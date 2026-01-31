import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function Value() {
  const [weight, setWeight] = useState("");
  const [karat, setKarat] = useState(24);
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState(null);

  const GOLD_24K_PRICE = 177.36;

  const calculate = () => {
    if (!weight) return;
    const purity = karat / 24;
    const value = Number(weight) * GOLD_24K_PRICE * purity;
    setResult(value.toFixed(2));
  };

  const clearAll = () => {
    setWeight("");
    setKarat(24);
    setResult(null);
  };

  return (
    <View className="p-4 bg-[#f7efe9] flex-1">

      {/* Top Price Card */}
      <View className="bg-[#f9e3df] p-4 rounded-xl mb-4">
        <Text className="text-gray-600">24K Gold</Text>
        <Text className="text-2xl font-bold">$177.36</Text>
        <Text className="text-right text-gray-500">Source: USD</Text>
      </View>

      {/* Calculator Card */}
      <View className="bg-[#fff2ee] p-4 rounded-2xl">

        {/* Weight */}
        <Text className="text-orange-500 mb-1">Weight</Text>
        <View className="flex-row items-center border-2 border-orange-400 rounded-xl px-4 h-14 mb-6">
          <TextInput
            placeholder="0"
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
            className="flex-1 text-lg"
          />
          <Text className="text-gray-500">g</Text>
        </View>

        {/* Floating Karat Label */}
        <View className="mb-2">
          <Text
            className={`absolute left-4 px-1 bg-[#fff2ee] z-10
              ${open ? "top-[-8px] text-orange-500 text-xs" : "top-4 text-gray-500 text-sm"}
            `}
          >
            Karat
          </Text>

          <Pressable
            onPress={() => setOpen(!open)}
            className={`h-14 bg-white rounded-xl px-4 flex-row items-center justify-between
              ${open ? "border-2 border-orange-400" : "border border-gray-300"}
            `}
          >
            <Text className="text-lg">{karat}K</Text>
            <AntDesign
              name={open ? "caretup" : "caretdown"}
              size={14}
              color="#555"
            />
          </Pressable>
        </View>

        {/* Dropdown */}
        {open && (
          <View className="bg-white rounded-xl overflow-hidden mt-2 mb-4 border border-gray-200">
            {[24, 22, 21, 18].map((k) => (
              <Pressable
                key={k}
                onPress={() => {
                  setKarat(k);
                  setOpen(false);
                }}
                className={({ pressed }) =>
                  `p-4 border-b border-gray-100
                  ${k === karat ? "bg-orange-100" : ""}
                  ${pressed ? "bg-orange-200" : ""}`
                }
              >
                <Text
                  className={`text-lg ${
                    k === karat ? "text-orange-600 font-bold" : "text-gray-700"
                  }`}
                >
                  {k}K
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Buttons */}
        <View className="flex-row mt-2">
          <Pressable
            onPress={calculate}
            className="flex-1 bg-orange-500 p-4 rounded-xl items-center mr-2"
          >
            <Text className="text-white font-bold text-lg">Calculate</Text>
          </Pressable>

          <Pressable
            onPress={clearAll}
            className="border border-gray-400 p-4 rounded-xl items-center w-24"
          >
            <Text className="text-gray-700 font-bold">Clear</Text>
          </Pressable>
        </View>

        {/* Result */}
        {result && (
          <Text className="text-center mt-4 text-xl font-bold">
            Value: ${result}
          </Text>
        )}
      </View>
    </View>
  );
}
