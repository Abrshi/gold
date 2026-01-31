import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";


const screenWidth = Dimensions.get("window").width;


export default function Index() {

  const [currency, setCurrency] = useState("ETB");
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("24K - Pure Gold");
  const [period, setPeriod] = useState("7d");
  const options = ["24K - Pure Gold", "23K", "22K", "21K", "18K", "17K","16K", "15K", "14K"];

  // Generate chart data based on selected period
  const getChartData = () => {
    switch (period) {
      case "7d":
        return {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          data: [120, 125, 123, 130, 128, 135, 140],
        };
      case "15d":
        return {
          labels: ["D1", "D3", "D5", "D7", "D9", "D11", "D13", "D15"],
          data: [118, 122, 125, 123, 128, 130, 132, 140],
        };
      case "1mo":
        return {
          labels: ["W1", "W2", "W3", "W4"],
          data: [120, 125, 128, 140],
        };
      case "3mo":
        return {
          labels: ["Mo1", "Mo2", "Mo3"],
          data: [115, 130, 140],
        };
      case "6mo":
        return {
          labels: ["Mo1", "Mo2", "Mo3", "Mo4", "Mo5", "Mo6"],
          data: [110, 120, 125, 130, 135, 140],
        };
      default:
        return {
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          data: [120, 125, 123, 130, 128, 135, 140],
        };
    }
  };

  const chartData = getChartData();


  return (
   
      <View className="flex-1 bg-[#fff8f7] text-black">
          
      
      <View className="h-20 justify-center px-4 ">
        {/* header content */}
        <View className="flex-row justify-between items-center">
          <Text className=" text-lg font-bold">GOLD ETHIOPIA</Text>
          <View className="flex-row items-center w-50 border border-orange-500 rounded-full relative overflow-hidden">

              {/* sliding background */}
              <View
                className={`absolute top-0 h-full w-1/2 bg-orange-500 rounded-full transition-all duration-300 ${
                  currency === "ETB" ? "left-0 w-[58%]" : "left-1/2 w-[58%]"
                }`}
              />

              {/* ETB */}
              <Pressable
                onPress={() => setCurrency("ETB")}
                className="px-3 py-2 w-1/2 items-center bg-orange-500/25"
              >
                <Text
                  className={`font-bold ${
                    currency === "ETB" ? "text-white " : "text-gray-700"
                  }`}
                >
                  ETB
                </Text>
              </Pressable>

              {/* USD */}
              <Pressable
                onPress={() => setCurrency("USD")}
                className="px-3 py-2 w-1/2 items-center bg-orange-500/25"
              >
                <Text
                  className={`font-bold ${
                    currency === "USD" ? "text-white " : "text-gray-700"
                  }`}
                >
                  USD
                </Text>
              </Pressable>

            </View>

          <View>
            <Text className="text-sm font-bold">

              <AntDesign
          name="bell"
          size={21}
          color="#555"
        />

            </Text>
          </View>
        </View>
      </View>


      {/* Scrollable content */}
      <ScrollView className="flex-1">
         
           <View className="w-[97%] relative z-10 bg-[#f9e3df] h-[79px] m-2 rounded-xl"> {/* relative = container for absolute */}
      
      {/* Selected value */}
     <View className="relative mx-2 mt-4 ">
  
  {/* Floating label */}
  <Text
    className={`
      h-[69px]
      absolute left-4 px-1
      transition-all
      ${value
        ? "-top-2 text-xs "
        : "top-4 text-gray-500"}
    `}
  >
    Gold Type
  </Text>

  {/* Selector */}
  <Pressable
    onPress={() => setOpen(!open)}
    className="flex-row items-center justify-between px-4 py-4 rounded-xl border border-orange-300"
  >
    <Text className="font-semibold text-black">
      {value || "Select gold type"}
    </Text>
    <Text className={`transition-transform ${open ? "rotate-180" : ""}`}>
      ▼
    </Text>
  </Pressable>

  {/* Dropdown */}
  {open && (
    <View className="absolute top-16 left-0 w-full bg-white rounded-xl border border-gray-200 z-50 shadow-lg">
      {options.map(item => (
        <Pressable
          key={item}
          onPress={() => {
            setValue(item);
            setOpen(false);
          }}
        >
          {({ pressed, hovered }) => (
            <View
              className={`
                px-4 py-3
                ${pressed || hovered ? "bg-orange-100" : ""}
              `}
            >
              <Text
                className={`font-medium ${
                  value === item ? "text-orange-500" : "text-gray-700"
                }`}
              >
                {item}
              </Text>
            </View>
          )}
        </Pressable>
      ))}
    </View>
  )}
</View>


    </View>



      <View className="h-auto justify-center px-4 py-7 bg-[#f9e3df]  rounded-xl mx-2 my-2">
     
      <View className="flex-row justify-between">
        <Text className="font-bold ">Gold Price </Text>
        
        <View className="flex-row items-center bg-green-100 px-3 py-1 rounded-full">
  <AntDesign name="check-circle" size={12} color="green" />
  <Text className="text-green-600 ml-1 text-xs font-semibold">Live</Text>
</View>

      </View>

     <View className="flex-row justify-between mt-2">
        <View>
        <Text className="text-2xl font-bold pb-2">$ 177.36 </Text>
        <Text className="text-xs text-black/60">USD/g . 20K</Text>
      </View>

      <View>
        <Text className="text-green-600 font-bold pb-2">+4.49% ^</Text>
        <Text className="text-xs text-black/60">24h change</Text>
      </View>

     </View>


      </View>
      

      <View className="h-auto justify-center px-4 py-4 bg-[#f9e3df]  rounded-xl mx-2 my-2">
     
      <View className="flex-row justify-between">
        <Text className="font-bold ">Merged Price </Text>
        <View className="bg-green-500/40 px-[4px] py- rounded-xl z-0">
        <Text className="text-green-600 mx-auto z-10 text-xs">+15%</Text>
        </View>
      </View>

     <View className="flex-row justify-between mt-2">
        <View>
        <Text className="text-2xl font-bold pb-2 text-green-500">$177.36 </Text>
        <Text className="text-xs text-black/60">USD/g . 20K</Text>
      </View>

     </View>


      </View>

  <View className="mx-2 my-2 bg-[#f9e3df] rounded-xl px-4 py-4">
    {/* Title */}
    <Text className="font-bold text-lg mb-3">Periodic</Text>
    
    {/* Period Selection Buttons */}
    <View className="flex-row justify-between mb-3 bg-white/50 rounded-xl p-1">
      {["7d", "15d", "1mo", "3mo", "6mo"].map((p) => (
        <Pressable
          key={p}
          onPress={() => setPeriod(p)}
          className={`flex-1 mx-1 py-1 rounded-lg ${
            period === p ? "border-2 border-[1px] border-orange-500 bg-orange-500/25" : "border-2 border-[1px] border-gray-500"
          }`}
        >
          <Text
            className={`text-center text-xs font-semibold ${
              period === p ? "text-orange-500" : "text-gray-700"
            }`}
          >
            {p}
          </Text>
        </Pressable>
      ))}
    </View>

    {/* Chart */}
    <LineChart
      data={{
        labels: chartData.labels,
        datasets: [
          {
            data: chartData.data,
          },
        ],
      }}
      width={screenWidth - 64}
      height={220}
      yAxisSuffix="$"
      chartConfig={{
        backgroundGradientFrom: "#f9e3df",
        backgroundGradientTo: "#f9e3df",
        decimalPlaces: 2,
        color: (opacity = 1) => `rgba(255, 120, 60, ${opacity})`,
        labelColor: () => "#555",
        propsForDots: {
          r: "4",
          strokeWidth: "2",
          stroke: "#ff7a45",
        },
      }}
      bezier
      style={{
        borderRadius: 16,
      }}
    />
  </View>
  <View className="h-auto justify-center px-4 py-4 bg-[#f9e3df]  rounded-xl mx-2 my-2">
     
     <View className="flex-row justify-between">
       <Text className="font-bold ">Period Range (7d)</Text>
      
     </View>

    <View className="flex-row gap-20 mt-2">
       <View>
       <View className="flex-row "> 
       <Text className="p-2 mr-5 mt-1 w-2 h-2 bg-green-500 rounded-full"></Text>
       <Text className="font-bold pb-2 text-gray-500 ">High</Text>
       </View>
       <Text className="text-2xl font-bold pb-2 text-green-500">$177.36 </Text>
       <Text className="text-xs text-black/60">USD/g . 20K</Text>
     </View>

     <View>
     <View className="flex-row "> 
       <Text className="p-2 mr-5 mt-1 w-2 h-2 bg-red-500 rounded-full"></Text>
       <Text className="font-bold pb-2 text-red-500 ">High</Text>
       </View>
       <Text className="text-2xl font-bold pb-2 text-green-500">$177.36 </Text>
     </View>

    </View>


     </View>
       
      </ScrollView>

    </View>
  );
}
