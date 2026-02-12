import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Accordion } from '@/components/Accordion';
import { NavGraph } from '@/components/NavGraph';
import { AnalyticsSection } from '@/components/AnalyticsSection';
import { AboutFundSection } from '@/components/AboutFundSection';
import { AssetAllocationSection } from '@/components/AssetAllocationSection';
import { ReturnAnalysisSection } from '@/components/ReturnAnalysisSection';
import { ReturnCalculator } from '@/components/ReturnCalculator';
import { Riskometer } from '@/components/Riskometer';
import { FundManagerSection } from '@/components/FundManagerSection';
import schemeData from '@/data/schemeData.json';
import { formatDate, formatPercentage } from '@/utils/helpers';

export default function SchemeDetailsScreen() {
  const { t } = useTranslation();
  const scheme = schemeData.result[0].mf_schemes[0];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="bg-white px-5 pt-6 pb-5 border-b border-gray-200">
          <View className="flex-row items-center mb-5">
            <Image 
              source={{ uri: scheme.amc_image_icons }}
              className="w-12 h-12 rounded-xl mr-3"
              resizeMode="contain"
            />
            <View className="flex-1">
              <Text className="text-lg font-semibold text-gray-900 mb-1">
                {scheme.scheme_name}
              </Text>
              <Text className="text-sm text-gray-600">{scheme.amc_name}</Text>
            </View>
          </View>

          <View className="flex-row items-end justify-between mb-5">
            <View>
              <Text className="text-sm text-gray-500 mb-1">{t('schemeDetails.nav')}</Text>
              <Text className="text-3xl font-semibold text-gray-900">
                {t('schemeDetails.navValue', { value: scheme.nav_value })}
              </Text>
              <Text className="text-xs text-gray-500 mt-1">
                {t('schemeDetails.asOn', { date: formatDate(scheme.nav_date) })}
              </Text>
            </View>
            
            <View className="items-end">
              <Text className="text-sm text-gray-500 mb-1">
                {t('schemeDetails.minInvestment')}
              </Text>
              <Text className="text-lg font-semibold text-gray-900">
                {t('schemeDetails.minInvestmentValue', { value: scheme.min_investment })}
              </Text>
            </View>
          </View>

          <View className="flex-row space-x-3">
            <TouchableOpacity className="flex-1 bg-primary py-3.5 rounded-xl shadow-sm">
              <Text className="text-white text-center text-base font-semibold">
                {t('schemeDetails.investNow')}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-1 border border-primary py-3.5 rounded-xl bg-white">
              <Text className="text-primary text-center text-base font-semibold">
                {t('schemeDetails.addToCart')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-5 py-5">
          <Accordion title={t('schemeDetails.navGraph.title')}>
            <View className="mb-2">
              <Text className="text-sm text-gray-600">
                {t('schemeDetails.navGraph.description')}
              </Text>
            </View>
            <NavGraph data={scheme.nav_json} />
          </Accordion>

          <Accordion title={t('schemeDetails.analytics.title')}>
            <AnalyticsSection data={scheme.analytics_data} />
          </Accordion>

          <Accordion title={t('schemeDetails.aboutFund.title')}>
            <AboutFundSection scheme={scheme} />
          </Accordion>

          <Accordion title={t('schemeDetails.assetAllocation.title')}>
            <AssetAllocationSection data={scheme.holding_asset_allocation} />
          </Accordion>

          <Accordion title={t('schemeDetails.returnAnalysis.title')}>
            <ReturnAnalysisSection 
              sipReturns={scheme.sip_returns}
              lumpsumReturns={scheme.lumpsum_return}
            />
          </Accordion>

          <Accordion title={t('schemeDetails.returnCalculator.title')}>
            <ReturnCalculator />
          </Accordion>

          <Accordion title={t('schemeDetails.riskometer.title')}>
            <Riskometer riskLevel={scheme.riskometer_value} />
          </Accordion>

          <Accordion title={t('schemeDetails.fundManager.title')}>
            <FundManagerSection managers={scheme.fund_managers} />
          </Accordion>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
