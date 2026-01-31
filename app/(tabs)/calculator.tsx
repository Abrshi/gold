import { AntDesign } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import Goldloss from "../components/calculater/goldloss";
import Puritytest from "../components/calculater/puritytest";
import Value from "../components/calculater/value";

export default function Calculator() {
  const [tab, setTab] = useState("value");
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    slideAnim.setValue(30); // start slightly right

    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      damping: 18,
      stiffness: 120,
    }).start();
  }, [tab]);

  const renderContent = () => {
    if (tab === "value") return <Value />;
    if (tab === "goldloss") return <Goldloss />;
    if (tab === "purity") return <Puritytest />;
  };

  return (
    <View className="flex-1 bg-[#fff8f7] text-black">
      <View className="flex-row justify-between items-center p-4" >
      <Text className="text-lg font-bold">Gold Calculator</Text>
      </View>
      {/* TAB HEADER */}
      <View className="flex-row justify-around bg-white p-4">
        <Pressable onPress={() => setTab("value")}>
          <AntDesign
                   name="calculator"
                   size={21}
                   color={tab === "value" ? '#1a1a1a' : '#555'}
                 />
          <Text className={`font-bold ${tab === "value" ? "text-orange-500" : "text-gray-600"}`}>
            Value
          </Text>
        </Pressable>

       <Pressable
  onPress={() => setTab("goldloss")}
  className="items-center justify-center gap-1"
>
  <AntDesign
    name="downcircleo"
    size={21}
    color={tab === "goldloss" ? "#1a1a1a" : "#555"}
  />
  <Text
    className={`font-bold text-xs ${
      tab === "goldloss" ? "text-orange-500" : "text-gray-600"
    }`}
  >
    Goldloss
  </Text>
</Pressable>


        <Pressable onPress={() => setTab("purity")}>
          <AntDesign
                   name="checkcircleo"
                   size={21}
                   color={tab === "purity" ? '#1a1a1a' : '#555'}
                 />
          <Text className={`font-bold ${tab === "purity" ? "text-orange-500" : "text-gray-600"}`}>
            Puritytest
          </Text>
        </Pressable>
      </View>

      {/* SLIDING CONTENT */}
      <Animated.View
        className="flex-1 p-4"
        style={{
          transform: [{ translateX: slideAnim }],
          opacity: slideAnim.interpolate({
            inputRange: [0, 30],
            outputRange: [1, 0],
          }),
        }}
      >
        {renderContent()}
      </Animated.View>

    </View>
  );
}
