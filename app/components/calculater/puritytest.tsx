import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function PurityTest() {
  const [air, setAir] = useState("");
  const [water, setWater] = useState("");
  const [purity, setPurity] = useState(null);

  const calculatePurity = () => {
    if (!air || !water) return;

    const sg = Number(air) / (Number(air) - Number(water));
    const karat = (sg / 19.32) * 24;

    setPurity(karat.toFixed(1));
  };

  const clearAll = () => {
    setAir("");
    setWater("");
    setPurity(null);
  };

  return (
    <View className="p-4 bg-[#f7efe9] flex-1">
      <View className="bg-[#fff2ee] p-4 rounded-2xl">

        <View className="flex-row items-center mb-4">
          <AntDesign name="experiment" size={18} color="#f97316" />
          <Text className="ml-2 text-lg font-semibold">
            Gold Purity (Specific Gravity) Test
          </Text>
        </View>

        <TextInput
          placeholder="Weight in Air"
          keyboardType="numeric"
          value={air}
          onChangeText={setAir}
          className="h-14 bg-white rounded-xl px-4 mb-3 text-lg"
        />

        <TextInput
          placeholder="Weight in Water"
          keyboardType="numeric"
          value={water}
          onChangeText={setWater}
          className="h-14 bg-white rounded-xl px-4 mb-4 text-lg"
        />

        <Pressable
          onPress={calculatePurity}
          className="bg-orange-500 p-4 rounded-xl items-center mb-2"
        >
          <Text className="text-white font-bold text-lg">
            Calculate Purity
          </Text>
        </Pressable>

        <Pressable
          onPress={clearAll}
          className="border border-orange-400 p-4 rounded-xl items-center"
        >
          <Text className="text-orange-500 font-bold">Clear</Text>
        </Pressable>

        {purity && (
          <Text className="text-center mt-4 text-xl font-bold">
            Estimated Purity: {purity}K
          </Text>
        )}
      </View>
    </View>
  );
}
