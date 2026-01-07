import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ 
        title: "INDEX",
        headerTitleAlign: "center",
        headerTitleStyle: { color: "#ffffffff" },
        headerStyle: { backgroundColor: "#4000ffff" } }}
         />
      <Stack.Screen name="about" options={{ title: "ABOUT" }}  />
      <Stack.Screen name="contact" options={{ title: "CONTACT" }} />
    </Stack>
  )
}
