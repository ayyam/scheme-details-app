import React, { useState } from 'react';
import { View, Text, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ 
  title, 
  children, 
  defaultExpanded = false 
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const rotation = useSharedValue(defaultExpanded ? 180 : 0);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
    rotation.value = withTiming(expanded ? 0 : 180, { duration: 200 });
  };

  const arrowStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }]
  }));

  return (
    <View className="bg-white rounded-xl mb-3 overflow-hidden">
      <TouchableOpacity
        onPress={toggleExpand}
        className="flex-row items-center justify-between p-4 border-b border-gray-100"
        activeOpacity={0.7}
      >
        <Text className="text-base font-semibold text-gray-800">{title}</Text>
        <Animated.View style={arrowStyle}>
          <Text className="text-gray-600 text-xl">▼</Text>
        </Animated.View>
      </TouchableOpacity>

      {expanded && (
        <View className="p-4">
          {children}
        </View>
      )}
    </View>
  );
};
