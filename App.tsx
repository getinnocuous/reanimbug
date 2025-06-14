/* eslint-disable react-native/no-inline-styles */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import Animated, {
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
} from 'react-native-reanimated';

function App() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: 'grey',
        }}
      >
        <View
          style={{
            flex: 1,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'grey',
              flexDirection: 'column',
            }}
          >
            <Animated.View
              entering={SlideInLeft.duration(500)}
              exiting={SlideOutRight.duration(500)}
              style={{
                flex: 1,
                backgroundColor: 'pink',
                borderColor: 'white',
                borderWidth: 1,
                width: '100%',
              }}
            />
            <Animated.View
              entering={SlideInRight.duration(500)}
              exiting={SlideOutLeft.duration(500)}
              style={{
                flex: 1,
                backgroundColor: 'blue',
                borderColor: 'white',
                borderWidth: 1,
                width: '100%',
              }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default App;
