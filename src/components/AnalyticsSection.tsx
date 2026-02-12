import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AnalyticsData } from '@/types';

interface AnalyticsSectionProps {
  data: AnalyticsData;
}

export const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const metrics = [
    { label: t('schemeDetails.analytics.beta'), value: data.beta },
    { label: t('schemeDetails.analytics.alpha'), value: data.alpha },
    { label: t('schemeDetails.analytics.sharpeRatio'), value: data.sharpe_ratio },
    { label: t('schemeDetails.analytics.sortinoRatio'), value: data.sortino_ratio },
    { label: t('schemeDetails.analytics.standardDeviation'), value: `${data.standard_deviation}%` },
    { label: t('schemeDetails.analytics.drawdown1Y'), value: `${data.Drawdown_1Y}%` },
    { label: t('schemeDetails.analytics.drawdown3Y'), value: `${data.Drawdown_3Y}%` }
  ];

  return (
    <View>
      <Text className="text-sm text-gray-600 mb-4">
        {t('schemeDetails.analytics.description')}
      </Text>
      
      <View className="bg-gray-50 rounded-xl px-3">
        {metrics.map((metric, index) => (
          <View key={index} className="flex-row justify-between items-center py-3 border-b border-gray-200">
            <Text className="text-sm text-gray-600">{metric.label}</Text>
            <Text className="text-sm font-semibold text-gray-900">{metric.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
