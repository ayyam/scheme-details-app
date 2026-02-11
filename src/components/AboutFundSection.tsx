import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MutualFundScheme } from '@/types';

interface AboutFundSectionProps {
  scheme: MutualFundScheme;
}

export const AboutFundSection: React.FC<AboutFundSectionProps> = ({ scheme }) => {
  const { t } = useTranslation();

  const lockInYears = parseInt(scheme.lock_in_period) / 365;

  const details = [
    { label: t('schemeDetails.aboutFund.aum'), value: scheme.aum_value },
    { label: t('schemeDetails.aboutFund.expenseRatio'), value: `${scheme.expense_ratio}%` },
    { label: t('schemeDetails.aboutFund.benchmarkIndex'), value: scheme.benchmark_index_name },
    { label: t('schemeDetails.aboutFund.category'), value: scheme.category_name },
    { label: t('schemeDetails.aboutFund.subCategory'), value: scheme.sub_category_name },
    { label: t('schemeDetails.aboutFund.riskLevel'), value: scheme.riskometer_value },
    { label: t('schemeDetails.aboutFund.exitLoad'), value: scheme.exit_load || 'Nil' },
    { 
      label: t('schemeDetails.aboutFund.lockInPeriod'), 
      value: t('schemeDetails.aboutFund.years', { count: lockInYears })
    },
    { label: t('schemeDetails.aboutFund.listingDate'), value: new Date(scheme.listing_date).toLocaleDateString('en-IN') },
    { label: t('schemeDetails.aboutFund.rta'), value: scheme.rta }
  ];

  return (
    <View>
      <View className="mb-4">
        <Text className="text-sm font-semibold text-gray-700 mb-2">
          {t('schemeDetails.aboutFund.objective')}
        </Text>
        <Text className="text-sm text-gray-600 leading-5">
          {scheme.scheme_objective}
        </Text>
      </View>

      <View className="space-y-3">
        {details.map((detail, index) => (
          <View key={index} className="flex-row justify-between items-start py-2 border-b border-gray-100">
            <Text className="text-sm text-gray-700 flex-1">{detail.label}</Text>
            <Text className="text-sm font-semibold text-gray-900 flex-1 text-right">
              {detail.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
