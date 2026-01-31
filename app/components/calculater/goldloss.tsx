import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function GoldLoss() {
  const [initialWeight, setInitialWeight] = useState("");
  const [finalWeight, setFinalWeight] = useState("");
  const [loss, setLoss] = useState(null);

  const calculateLoss = () => {
    if (!initialWeight || !finalWeight) return;
    const value = Number(initialWeight) - Number(finalWeight);
    setLoss(value.toFixed(2));
  };

  const clearAll = () => {
    setInitialWeight("");
    setFinalWeight("");
    setLoss(null);
  };

  return (
    <View className="p-4 bg-[#f7efe9] flex-1">
      <View className="bg-[#fff2ee] p-4 rounded-2xl">

        <View className="flex-row items-center mb-4">
          <AntDesign name="infocirlceo" size={18} color="#f97316" />
          <Text className="ml-2 text-lg font-semibold">
            Gold Loss Calculation
          </Text>
        </View>

        <TextInput
          placeholder="Initial Weight"
          keyboardType="numeric"
          value={initialWeight}
          onChangeText={setInitialWeight}
          className="h-14 bg-white rounded-xl px-4 mb-3 text-lg"
        />

        <TextInput
          placeholder="Final Weight"
          keyboardType="numeric"
          value={finalWeight}
          onChangeText={setFinalWeight}
          className="h-14 bg-white rounded-xl px-4 mb-4 text-lg"
        />

        <Pressable
          onPress={calculateLoss}
          className="bg-orange-500 p-4 rounded-xl items-center mb-2"
        >
          <Text className="text-white font-bold text-lg">
            Calculate Loss
          </Text>
        </Pressable>

        <Pressable
          onPress={clearAll}
          className="border border-orange-400 p-4 rounded-xl items-center"
        >
          <Text className="text-orange-500 font-bold">Clear</Text>
        </Pressable>

        {loss !== null && (
          <Text className="text-center mt-4 text-xl font-bold">
            Loss: {loss} g
          </Text>
        )}
      </View>
    </View>
  );
}
