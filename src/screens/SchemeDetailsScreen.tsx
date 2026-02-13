import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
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
import { formatDate } from '@/utils/helpers';

export default function SchemeDetailsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const scheme = schemeData.result[0].mf_schemes[0];

  return (
    <SafeAreaView className="flex-1 bg-[#F3F6F4]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-6 pb-4">
          <TouchableOpacity
            onPress={() => router.back()}
            className="self-start mb-4 px-3 py-1.5 rounded-full bg-white/80 border border-white/70"
            activeOpacity={0.8}
          >
            <Text className="text-xs font-semibold text-gray-700">Back</Text>
          </TouchableOpacity>

          <View className="bg-white rounded-3xl p-5 shadow-lg overflow-hidden">
            <View className="absolute -top-8 -right-12 h-28 w-28 rounded-full bg-primary/10" />
            <View className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-primary/5" />

            <View className="flex-row items-center mb-4">
            <Image 
              source={{ uri: scheme.amc_image_icons }}
              className="w-14 h-14 rounded-2xl mr-3"
              resizeMode="contain"
            />
            <View className="flex-1">
              <Text className="text-xl font-semibold text-gray-900 mb-1">
                {scheme.scheme_name}
              </Text>
              <Text className="text-sm text-gray-600">{scheme.amc_name}</Text>
            </View>
            </View>

            <Text className="text-base text-gray-700 leading-6 mb-4">
              {scheme.scheme_description_ai}
            </Text>

            <View className="flex-row flex-wrap mb-4">
              <View className="bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full mr-2 mb-2">
                <Text className="text-xs font-semibold text-emerald-700">
                  {scheme.category_name}
                </Text>
              </View>
              <View className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full mr-2 mb-2">
                <Text className="text-xs font-semibold text-slate-700">
                  {scheme.sub_category_name}
                </Text>
              </View>
              <View className="bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full mb-2">
                <Text className="text-xs font-semibold text-rose-700">
                  Risk: {scheme.riskometer_value}
                </Text>
              </View>
            </View>

            <View className="flex-row flex-wrap -mx-2">
              <View className="w-1/2 px-2 mb-3">
                <View className="bg-[#F8FAF9] border border-gray-100 rounded-2xl p-3">
                  <Text className="text-xs text-gray-500 mb-1">{t('schemeDetails.nav')}</Text>
                  <Text className="text-lg font-semibold text-gray-900">
                    {t('schemeDetails.navValue', { value: scheme.nav_value })}
                  </Text>
                  <Text className="text-[11px] text-gray-400">
                    {t('schemeDetails.asOn', { date: formatDate(scheme.nav_date) })}
                  </Text>
                </View>
              </View>
              <View className="w-1/2 px-2 mb-3">
                <View className="bg-[#F8FAF9] border border-gray-100 rounded-2xl p-3">
                  <Text className="text-xs text-gray-500 mb-1">
                    {t('schemeDetails.minInvestment')}
                  </Text>
                  <Text className="text-lg font-semibold text-gray-900">
                    {t('schemeDetails.minInvestmentValue', { value: scheme.min_investment })}
                  </Text>
                  <Text className="text-[11px] text-gray-400">One-time</Text>
                </View>
              </View>
              <View className="w-1/2 px-2">
                <View className="bg-[#F8FAF9] border border-gray-100 rounded-2xl p-3">
                  <Text className="text-xs text-gray-500 mb-1">AUM</Text>
                  <Text className="text-lg font-semibold text-gray-900">
                    {scheme.aum_value}
                  </Text>
                  <Text className="text-[11px] text-gray-400">Assets under mgmt</Text>
                </View>
              </View>
              <View className="w-1/2 px-2">
                <View className="bg-[#F8FAF9] border border-gray-100 rounded-2xl p-3">
                  <Text className="text-xs text-gray-500 mb-1">Expense Ratio</Text>
                  <Text className="text-lg font-semibold text-gray-900">
                    {scheme.expense_ratio}%
                  </Text>
                  <Text className="text-[11px] text-gray-400">Annual</Text>
                </View>
              </View>
            </View>

            <View className="flex-row space-x-3 mt-4">
              <TouchableOpacity className="flex-1 bg-primary py-3.5 rounded-2xl shadow-sm mr-3">
                <Text className="text-white text-center text-base font-semibold">
                  {t('schemeDetails.investNow')}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity className="flex-1 border border-primary py-3.5 rounded-2xl bg-white">
                <Text className="text-primary text-center text-base font-semibold">
                  {t('schemeDetails.addToCart')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View className="px-5 pb-8">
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
