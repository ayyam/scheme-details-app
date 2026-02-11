import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { calculateSIPReturns, calculateLumpsumReturns, formatCurrency } from '@/utils/helpers';

export const ReturnCalculator: React.FC = () => {
  const { t } = useTranslation();
  const [mode, setMode] = useState<'sip' | 'lumpsum'>('sip');
  const [amount, setAmount] = useState('5000');

  const calculation = useMemo(() => {
    const amt = parseInt(amount) || 0;
    if (mode === 'sip') {
      return calculateSIPReturns(amt, 5);
    } else {
      return calculateLumpsumReturns(amt, 5);
    }
  }, [amount, mode]);

  return (
    <View>
      <View className="flex-row bg-gray-100 rounded-lg p-1 mb-4">
        <TouchableOpacity
          onPress={() => setMode('sip')}
          className={`flex-1 py-2 rounded-md ${mode === 'sip' ? 'bg-white' : ''}`}
          activeOpacity={0.7}
        >
          <Text className={`text-center text-sm font-medium ${mode === 'sip' ? 'text-primary' : 'text-gray-600'}`}>
            {t('schemeDetails.returnCalculator.monthlySip')}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => setMode('lumpsum')}
          className={`flex-1 py-2 rounded-md ${mode === 'lumpsum' ? 'bg-white' : ''}`}
          activeOpacity={0.7}
        >
          <Text className={`text-center text-sm font-medium ${mode === 'lumpsum' ? 'text-primary' : 'text-gray-600'}`}>
            {t('schemeDetails.returnCalculator.oneTime')}
          </Text>
        </TouchableOpacity>
      </View>

      <View className="mb-6">
        <Text className="text-sm text-gray-700 mb-2">
          {t('schemeDetails.returnCalculator.amount')}
        </Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder={t('schemeDetails.returnCalculator.enterAmount')}
          className="border border-gray-300 rounded-lg px-4 py-3 text-base"
        />
      </View>

      <View className="bg-gray-50 rounded-lg p-4 space-y-3">
        <View className="flex-row justify-between items-center">
          <Text className="text-sm text-gray-600">
            {t('schemeDetails.returnCalculator.totalInvested')}
          </Text>
          <Text className="text-base font-semibold text-gray-900">
            {formatCurrency(calculation.invested)}
          </Text>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-sm text-gray-600">
            {t('schemeDetails.returnCalculator.estimatedReturns')}
          </Text>
          <Text className="text-base font-semibold text-success">
            {formatCurrency(calculation.returns)}
          </Text>
        </View>

        <View className="h-px bg-gray-300" />

        <View className="flex-row justify-between items-center">
          <Text className="text-base font-semibold text-gray-800">
            {t('schemeDetails.returnCalculator.totalValue')}
          </Text>
          <Text className="text-lg font-bold text-primary">
            {formatCurrency(calculation.total)}
          </Text>
        </View>
      </View>

      <Text className="text-xs text-gray-500 mt-3 text-center">
        Assuming 12% annual return for 5 years
      </Text>
    </View>
  );
};
