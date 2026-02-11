import React from 'react';
import { View, Text } from 'react-native';
import { Canvas, Rect } from '@shopify/react-native-skia';
import { useTranslation } from 'react-i18next';

interface RiskometerProps {
  riskLevel: string;
}

export const Riskometer: React.FC<RiskometerProps> = ({ riskLevel }) => {
  const { t } = useTranslation();

  const riskLevels = [
    { key: 'low', label: t('schemeDetails.riskometer.low'), color: '#10B981' },
    { key: 'moderatelyLow', label: t('schemeDetails.riskometer.moderatelyLow'), color: '#84CC16' },
    { key: 'moderate', label: t('schemeDetails.riskometer.moderate'), color: '#F59E0B' },
    { key: 'moderatelyHigh', label: t('schemeDetails.riskometer.moderatelyHigh'), color: '#F97316' },
    { key: 'high', label: t('schemeDetails.riskometer.high'), color: '#EF4444' },
    { key: 'veryHigh', label: t('schemeDetails.riskometer.veryHigh'), color: '#DC2626' }
  ];

  const normalizedRisk = riskLevel.toLowerCase().replace(/\s+/g, '');
  const currentIndex = riskLevels.findIndex(
    level => level.key.toLowerCase() === normalizedRisk
  );

  const barWidth = 50;
  const barHeight = 20;
  const spacing = 4;

  return (
    <View>
      <View className="items-center mb-4">
        <Canvas style={{ width: 340, height: 40 }}>
          {riskLevels.map((level, index) => {
            const x = index * (barWidth + spacing);
            const isActive = index === currentIndex;
            const opacity = isActive ? 1 : 0.3;

            return (
              <Rect
                key={index}
                x={x}
                y={10}
                width={barWidth}
                height={barHeight}
                color={level.color}
                opacity={opacity}
              />
            );
          })}
        </Canvas>
      </View>

      <View className="flex-row flex-wrap justify-between px-2">
        {riskLevels.map((level, index) => (
          <View key={index} className="w-1/3 mb-2">
            <View className="flex-row items-center">
              <View 
                className="w-3 h-3 rounded-full mr-1"
                style={{ 
                  backgroundColor: level.color,
                  opacity: index === currentIndex ? 1 : 0.3
                }}
              />
              <Text 
                className={`text-xs ${index === currentIndex ? 'font-semibold text-gray-900' : 'text-gray-600'}`}
              >
                {level.label}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {currentIndex !== -1 && (
        <View className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <Text className="text-xs text-yellow-800">
            Current Risk Level: <Text className="font-semibold">{riskLevels[currentIndex].label}</Text>
          </Text>
        </View>
      )}
    </View>
  );
};
