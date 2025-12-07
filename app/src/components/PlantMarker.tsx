import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  PanResponder,
  PanResponderGestureState,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { Plant } from "../types";

interface PlantMarkerProps {
  id: string;
  plant: Plant;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDrag: (id: string, dx: number, dy: number) => void;
  growthScale?: number;
}

export const PlantMarker = ({
  id,
  plant,
  x,
  y,
  scale,
  rotation,
  isSelected,
  onSelect,
  onDrag,
  growthScale = 1,
}: PlantMarkerProps) => {
  const pan = useRef(new Animated.ValueXY()).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation for unselected plants
  React.useEffect(() => {
    if (!isSelected) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isSelected]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isSelected,
      onMoveShouldSetPanResponder: () => isSelected,
      onPanResponderGrant: () => {
        pan.setOffset({
          x: 0,
          y: 0,
        });
        Haptics.selectionAsync();
      },
      onPanResponderMove: (_, gestureState) => {
        if (isSelected) {
            // We don't use Animated.event here because we need to pass the delta to the parent
            // But for immediate feedback we could use it. 
            // However, the parent controls the absolute position state.
            // So we will just fire the callback.
             // Actually, for smooth dragging, we usually update local animated value
             // and then sync with parent on release, OR update parent on every frame.
             // Given the requirements, updating parent on move is simpler for state consistency
             // though potentially less performant. Let's try direct callback.
             onDrag(id, gestureState.dx, gestureState.dy);
        }
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
    })
  ).current;

  // If we want to use the PanResponder to actually move the view, we need to handle the accumulation.
  // But the parent `scan.tsx` updates the `x` and `y` props on every drag event.
  // So we just render at `x` and `y`.
  // The issue with `onDrag` updating parent state on every move is that it might be jittery if React is slow.
  // A better approach for `PlantMarker` is to let it handle its own position visually during drag,
  // and commit to parent on release. 
  // HOWEVER, the existing `scan.tsx` logic `handlePlantDrag` updates state. 
  // Let's stick to the prop-driven approach for now as it ensures the "Sustainability" metrics update in real-time if position mattered (it doesn't yet, but might).
  // Actually, looking at `scan.tsx`, `handlePlantDrag` updates the state.
  // The `PanResponder` in `PlantMarker` needs to be careful not to create a feedback loop if we use `Animated.Value` AND props.
  
  // Let's refine: We will use the props `x` and `y` for positioning.
  // We will use `onDrag` to request position updates.
  // We need to reset the internal pan offset on every render or just not use `pan` for positioning if we rely on props.
  
  // Wait, if we rely on props `x` and `y`, we don't need `pan` Animated.Value for position.
  // We just need the gesture deltas.
  
  // BUT, `PanResponder` gestureState.dx/dy are accumulated distance since touch start.
  // If we pass that to `onDrag` which adds it to the *current* state, we will get exponential movement.
  // We need the *delta* since last event.
  
  // Let's implement a simple delta tracker.
  const lastGesturePosition = useRef({ x: 0, y: 0 });

  const panResponderCustom = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isSelected,
      onMoveShouldSetPanResponder: () => isSelected,
      onPanResponderGrant: () => {
        lastGesturePosition.current = { x: 0, y: 0 };
        Haptics.selectionAsync();
      },
      onPanResponderMove: (_, gestureState) => {
        const dx = gestureState.dx - lastGesturePosition.current.x;
        const dy = gestureState.dy - lastGesturePosition.current.y;
        
        onDrag(id, dx, dy);
        
        lastGesturePosition.current = { x: gestureState.dx, y: gestureState.dy };
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderRelease: () => {
        lastGesturePosition.current = { x: 0, y: 0 };
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      },
    })
  ).current;


  const totalScale = scale * growthScale;

  return (
    <Animated.View
      style={[
        styles.plantMarker,
        {
          left: x - 30 * totalScale, // Center the marker
          top: y - 30 * totalScale,
          transform: [
            { scale: totalScale },
            { rotate: `${rotation}deg` },
          ],
          zIndex: isSelected ? 1000 : 1,
        },
      ]}
      {...panResponderCustom.panHandlers}
    >
      <TouchableOpacity
        onPress={() => onSelect(id)}
        onLongPress={() => {
            onSelect(id);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        }}
        activeOpacity={0.9}
        // We need to disable the touchable opacity's handling if we are dragging,
        // but PanResponder usually takes precedence.
        delayLongPress={200}
      >
        <LinearGradient
          colors={
            isSelected ? ["#8B5CF6", "#7C3AED"] : ["#16A34A", "#15803D"]
          }
          style={[
            styles.plantMarkerGradient,
            isSelected && styles.plantMarkerGradientSelected,
          ]}
        >
          <Text style={styles.plantMarkerEmoji}>
            {plant?.image || "🌱"}
          </Text>
        </LinearGradient>

        {!isSelected && (
          <Animated.View
            style={[
              styles.plantMarkerPulse,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          />
        )}

        {isSelected && (
          <View style={styles.selectedIndicatorContainer}>
            <Text style={styles.selectedIndicator}>✓</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  plantMarker: {
    position: "absolute",
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  plantMarkerGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  plantMarkerGradientSelected: {
    borderColor: "#FFF",
    borderWidth: 4,
  },
  plantMarkerEmoji: {
    fontSize: 32,
  },
  plantMarkerPulse: {
    position: "absolute",
    top: -5,
    left: -5,
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#16A34A",
    opacity: 0.3,
    pointerEvents: "none",
  },
  selectedIndicatorContainer: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#8B5CF6",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  selectedIndicator: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
