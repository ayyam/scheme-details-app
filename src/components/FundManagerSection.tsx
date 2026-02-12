import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { FundManager } from '@/types';
import { formatDate } from '@/utils/helpers';

interface FundManagerSectionProps {
  managers: FundManager[];
}

export const FundManagerSection: React.FC<FundManagerSectionProps> = ({ managers }) => {
  const { t } = useTranslation();

  return (
    <View className="space-y-4">
      {managers.map((manager, index) => (
        <View key={index} className="flex-row items-center justify-between py-3 border-b border-gray-200">
          <View className="flex-1">
            <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mb-2">
              <Text className="text-lg font-bold text-primary">
                {manager.person_name.charAt(0)}
              </Text>
            </View>
            <Text className="text-base font-semibold text-gray-900">
              {manager.person_name}
            </Text>
            <Text className="text-sm text-gray-600 mt-1">
              {t('schemeDetails.fundManager.since', { date: formatDate(manager.date_from) })}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};
