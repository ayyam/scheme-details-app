import React, { useMemo } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { Canvas, Path, LinearGradient, vec, Line } from '@shopify/react-native-skia';
import { NavData } from '@/types';

interface NavGraphProps {
  data: NavData[];
  color?: string;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRAPH_WIDTH = SCREEN_WIDTH - 32;
const GRAPH_HEIGHT = 200;
const PADDING = 20;

export const NavGraph: React.FC<NavGraphProps> = ({ data, color = '#00A86B' }) => {
  const { path, gradientPath, minValue, maxValue, points } = useMemo(() => {
    if (!data || data.length === 0) {
      return { path: '', gradientPath: '', minValue: 0, maxValue: 0, points: [] };
    }

    const values = data.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    const chartWidth = GRAPH_WIDTH - (PADDING * 2);
    const chartHeight = GRAPH_HEIGHT - (PADDING * 2);
    const stepX = chartWidth / (data.length - 1);

    const pts = data.map((item, index) => {
      const x = PADDING + (index * stepX);
      const y = PADDING + chartHeight - ((item.value - min) / range * chartHeight);
      return { x, y };
    });

    let pathString = `M ${pts[0].x} ${pts[0].y}`;
    
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const cpX1 = prev.x + (curr.x - prev.x) / 3;
      const cpY1 = prev.y;
      const cpX2 = prev.x + 2 * (curr.x - prev.x) / 3;
      const cpY2 = curr.y;
      pathString += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${curr.x} ${curr.y}`;
    }

    let gradPath = pathString;
    gradPath += ` L ${pts[pts.length - 1].x} ${GRAPH_HEIGHT - PADDING}`;
    gradPath += ` L ${pts[0].x} ${GRAPH_HEIGHT - PADDING} Z`;

    return {
      path: pathString,
      gradientPath: gradPath,
      minValue: min,
      maxValue: max,
      points: pts
    };
  }, [data]);

  return (
    <View className="bg-white rounded-2xl p-4">
      <Canvas style={{ width: GRAPH_WIDTH, height: GRAPH_HEIGHT }}>
        <Path path={gradientPath} opacity={0.2}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, GRAPH_HEIGHT)}
            colors={[color, '#FFFFFF']}
          />
        </Path>
        <Path
          path={path}
          style="stroke"
          strokeWidth={2.5}
          color={color}
        />
        <Line
          p1={vec(PADDING, GRAPH_HEIGHT - PADDING)}
          p2={vec(GRAPH_WIDTH - PADDING, GRAPH_HEIGHT - PADDING)}
          color="#E5E7EB"
          strokeWidth={1}
        />
      </Canvas>
      
      <View className="flex-row justify-between mt-2 px-2">
        <Text className="text-xs text-gray-500">
          {data[0]?.date ? new Date(data[0].date).getFullYear() : ''}
        </Text>
        <Text className="text-xs text-gray-500">
          {data[data.length - 1]?.date ? new Date(data[data.length - 1].date).getFullYear() : ''}
        </Text>
      </View>

      <View className="flex-row justify-between mt-1 px-2">
        <Text className="text-xs text-gray-600 font-semibold">
          Min: ₹{minValue.toFixed(2)}
        </Text>
        <Text className="text-xs text-gray-600 font-semibold">
          Max: ₹{maxValue.toFixed(2)}
        </Text>
      </View>
    </View>
  );
};
