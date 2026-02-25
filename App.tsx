import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

const API_KEY = "APIKEY"

interface WeatherData {
  name: string
  main: {
    temp: number
    humidity: number
  };
  weather: {
    main: string
    description: string
    icon: string
  }[];
}

export default function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<WeatherData | null>(null)

  const handleSearch = async () => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data: WeatherData = await response.json()
    if ( data.main && data.weather ) {
      setWeather( data )
    } else {
      setWeather( null )
      alert( "City not found!" )
    }
  } catch (error) {
    console.error(error)
    alert("Error fetching weather")
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather App</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter city"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Search" onPress={handleSearch} />

      {weather && (
        <View style={ styles.result }>
          <Text style={ styles.city }> { weather.name } </Text>
          <Text> Temperature: { weather.main.temp } °C </Text>
          <Text> Condition: { weather.weather[0].main } </Text>
          <Text> Humidity: { weather.main.humidity } % </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 16, textAlign: "center" },
  input: { borderWidth: 1, padding: 8, marginBottom: 8 },
  result: { marginTop: 24, alignItems: "center" },
  city: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});

