import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import schemeData from '@/data/schemeData.json';
import { formatDate } from '@/utils/helpers';

export default function Index() {
  const router = useRouter();
  const scheme = schemeData.result[0].mf_schemes[0];

  return (
    <SafeAreaView className="flex-1 bg-[#F3F6F4]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-6 pb-10">
          <View className="bg-white rounded-3xl p-5 shadow-lg mb-5 overflow-hidden">
            <View className="absolute -top-6 -right-10 h-24 w-24 rounded-full bg-primary/10" />
            <View className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-primary/5" />

            <View className="flex-row items-center mb-4">
              <Image
                source={{ uri: scheme.amc_image_icons }}
                className="w-12 h-12 rounded-2xl mr-3"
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
                  <Text className="text-xs text-gray-500 mb-1">NAV</Text>
                  <Text className="text-lg font-semibold text-gray-900">
                    ₹{scheme.nav_value}
                  </Text>
                  <Text className="text-[11px] text-gray-400">
                    as on {formatDate(scheme.nav_date)}
                  </Text>
                </View>
              </View>
              <View className="w-1/2 px-2 mb-3">
                <View className="bg-[#F8FAF9] border border-gray-100 rounded-2xl p-3">
                  <Text className="text-xs text-gray-500 mb-1">Min Investment</Text>
                  <Text className="text-lg font-semibold text-gray-900">
                    ₹{scheme.min_investment}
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
          </View>

          <TouchableOpacity
            onPress={() => router.push('/scheme-details')}
            className="bg-primary py-4 rounded-2xl shadow-sm"
            activeOpacity={0.8}
          >
            <Text className="text-white text-center text-base font-semibold">
              Open Scheme Details
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
