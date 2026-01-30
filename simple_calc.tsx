import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const evaluateExpression = (expression: string): string => {
    try {
      // Remove spaces
      const cleanExpr = expression.replace(/\s/g, "");
      
      // Use Function constructor instead of eval for safer execution
      const calculatedResult = Function('"use strict"; return (' + cleanExpr + ')')();
      
      // Round to avoid floating point errors and format nicely
      return Number(calculatedResult).toFixed(10).replace(/\.?0+$/, '');
    } catch (e) {
      return "Error";
    }
  };

  const handlePress = (value: string) => {
    if (value === "C") {
      setInput("");
      setResult("");
    } else if (value === "=") {
      if (input) {
        const calculatedResult = evaluateExpression(input);
        setResult(calculatedResult);
        setInput(calculatedResult);
      }
    } else if (value === "DEL") {
      setInput(input.slice(0, -1));
    } else {
      // Prevent multiple operators in a row
      if (["+", "-", "*", "/"].includes(value) && input && ["+", "-", "*", "/"].includes(input[input.length - 1])) {
        return;
      }
      setInput(input + value);
    }
  };

  const buttons = [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "=", "+"],
    ["DEL", "C"],
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.input}>{input || "0"}</Text>
        <Text style={styles.result}>{result}</Text>
      </View>

      <View style={styles.buttons}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  (btn === "=" || btn === "C" || btn === "DEL") && styles.operatorButton,
                ]}
                onPress={() => handlePress(btn)}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#201e1eff",
    padding: 16,
    justifyContent: "flex-start",
  },
  display: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
    marginBottom: 20,
    paddingRight: 20,
  },
  input: {
    fontSize: 28,
    color: "#c7b4b4ff",
    minHeight: 40,
  },
  result: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#f0e5e5ff",
    minHeight: 50,
  },
  buttons: {
    flex: 2,
    justifyContent: "space-around",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#8b6868ff",
    padding: 20,
    borderRadius: 10,
    minWidth: 60,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
  },
  operatorButton: {
    backgroundColor: "#b8860bff",
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#f0e5e5ff",
  },
});