import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import Home from '../bottom_Screen/Home';
import Menu from '../bottom_Screen/Menu';
import Profile from '../bottom_Screen/Profile';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';



/*
screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = route.name === 'Home' 
            ? (focused ? 'home' : 'home-outline')
            : (focused ? 'profile' : 'profile-outline');
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato', //
        tabBarInactiveTintColor: 'gray', //
      })}

*/

const Bottom=createBottomTabNavigator();

const BottomNavigation = () => {
  return (
    <NavigationContainer>
        <Bottom.Navigator>
            <Bottom.Screen 
                name="Home" 
                component={Home} 
                options={{
                    headerShown:false,
                    tabBarIcon:({size,color})=>{
                        return(
                            <Image
                                source={require('../../images/home.png')}
                                style={{width:size,height:size,tintColor:color}}
                            />
                        )
                    }}}
                />
             <Bottom.Screen 
                name="Menu" 
                component={Menu} 
                 options={{
                    headerShown:false,
                    tabBarIcon:({size,color})=>{
                        return(
                            <Image
                                source={require('../../images/menu.png')}
                                style={{width:size,height:size,tintColor:color}}
                            />
                        )
                    }}}
                />
             <Bottom.Screen 
                name="Profile" 
                component={Profile} 
                 options={{
                    headerShown:false,
                    tabBarIcon:({size,color})=>{
                        return(
                            <Image
                                source={require('../../images/profile.png')}
                                style={{width:size,height:size,tintColor:color}}
                            />
                        )
                    }}}
                />   
           
        </Bottom.Navigator>
    </NavigationContainer>
  )
}



export default BottomNavigation

const styles = StyleSheet.create({})