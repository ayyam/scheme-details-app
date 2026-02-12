import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ReturnData } from '@/types';
import { formatPercentage } from '@/utils/helpers';

interface ReturnAnalysisSectionProps {
  sipReturns: ReturnData[];
  lumpsumReturns: ReturnData[];
}

export const ReturnAnalysisSection: React.FC<ReturnAnalysisSectionProps> = ({
  sipReturns,
  lumpsumReturns
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'sip' | 'lumpsum'>('sip');

  const currentData = activeTab === 'sip' ? sipReturns : lumpsumReturns;

  return (
    <View>
      <View className="flex-row bg-gray-100 rounded-xl p-1 mb-4">
        <TouchableOpacity
          onPress={() => setActiveTab('sip')}
          className={`flex-1 py-2 rounded-md ${activeTab === 'sip' ? 'bg-white' : ''}`}
          activeOpacity={0.7}
        >
          <Text className={`text-center text-sm font-medium ${activeTab === 'sip' ? 'text-primary' : 'text-gray-600'}`}>
            {t('schemeDetails.returnAnalysis.sipReturns')}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => setActiveTab('lumpsum')}
          className={`flex-1 py-2 rounded-md ${activeTab === 'lumpsum' ? 'bg-white' : ''}`}
          activeOpacity={0.7}
        >
          <Text className={`text-center text-sm font-medium ${activeTab === 'lumpsum' ? 'text-primary' : 'text-gray-600'}`}>
            {t('schemeDetails.returnAnalysis.lumpsumReturns')}
          </Text>
        </TouchableOpacity>
      </View>

      <View className="bg-gray-50 rounded-xl px-3">
        {currentData.map((item, index) => {
          const percentage = typeof item.percentage === 'string' 
            ? parseFloat(item.percentage) 
            : item.percentage;

          return (
            <View key={index} className="flex-row justify-between items-center py-3 border-b border-gray-200">
              <Text className="text-sm text-gray-700">{item.month}</Text>
              <Text className={`text-sm font-semibold ${percentage >= 0 ? 'text-success' : 'text-danger'}`}>
                {formatPercentage(percentage)}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
