import React from 'react';
import { View, Text } from 'react-native';
import { Canvas, Path, Skia } from '@shopify/react-native-skia';
import { useTranslation } from 'react-i18next';
import { AssetAllocation } from '@/types';

interface AssetAllocationSectionProps {
  data: AssetAllocation[];
}

const COLORS = ['#00A86B', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

export const AssetAllocationSection: React.FC<AssetAllocationSectionProps> = ({ data }) => {
  const { t } = useTranslation();
  const size = 160;
  const strokeWidth = 35;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;

  const createArc = (startAngle: number, endAngle: number): string => {
    const start = polarToCartesian(center, center, radius, endAngle);
    const end = polarToCartesian(center, center, radius, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
    
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  };

  const polarToCartesian = (cx: number, cy: number, r: number, angle: number) => {
    const angleInRadians = ((angle - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(angleInRadians),
      y: cy + r * Math.sin(angleInRadians)
    };
  };

  let currentAngle = 0;

  return (
    <View>
      <Text className="text-sm text-gray-600 mb-4">
        {t('schemeDetails.assetAllocation.description')}
      </Text>

      <View className="items-center mb-6">
        <Canvas style={{ width: size, height: size }}>
          {data.map((item, index) => {
            const angle = (item.asset_percentage / 100) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            currentAngle = endAngle;

            const path = Skia.Path.MakeFromSVGString(createArc(startAngle, endAngle));
            
            return path ? (
              <Path
                key={index}
                path={path}
                color={COLORS[index % COLORS.length]}
                style="stroke"
                strokeWidth={strokeWidth}
                strokeCap="butt"
              />
            ) : null;
          })}
        </Canvas>
      </View>

      <View className="space-y-2">
        {data.map((item, index) => (
          <View key={index} className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <View 
                className="w-4 h-4 rounded mr-2" 
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <Text className="text-sm text-gray-700">{item.asset_name}</Text>
            </View>
            <Text className="text-sm font-semibold text-gray-900">
              {item.asset_percentage.toFixed(2)}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
