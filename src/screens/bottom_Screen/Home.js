import { SafeAreaView, StyleSheet, Text, View,ScrollView,Image } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import Category from '../../components/Category'



const categoryData = [
    {id:1, title:'Menu@99', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:2, title:'Loaded@299', imgUrl:require('../../images/category_images/pizza3.jpg')},
    {id:3, title:'Sourdough@299', imgUrl:require('../../images/category_images/pizza2.jpg')},
    {id:4, title:'Cheese Lava', imgUrl:require('../../images/category_images/pizza2.jpg')},
    {id:5, title:'Sourdough Range', imgUrl:require('../../images/category_images/pizza3.jpg')},
    {id:6, title:'Rice Bowls', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:7, title:'Menu@99', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:8, title:'Menu@109', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:9, title:'Menu@299', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:10, title:'Menu@99', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:11, title:'Menu@109', imgUrl:require('../../images/category_images/pizza.jpg')},
    {id:12, title:'Menu@299', imgUrl:require('../../images/category_images/pizza.jpg')},

]


const Home = () => {
    return (
        <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
            <View>
                <View>
                    <View style={styles.topBar}>
                        <View>
                            <View style={{flexDirection:'row',gap:6}}>
                            <Image style={{height:12,width:12, marginTop:4,}} source={require('../../images/location.png')}/>
                            <Text style={{color:'white'}}>Patil Nagar</Text>
                            <Image style={{height:12,width:12, marginTop:4, tintColor:'white'}} source={require('../../images/down.png')}/>
                            </View>
                            <Text style={{color:'white', fontSize:12, opacity:0.5}}>Patil Nagar, Bavdhan, Pune</Text>
                        </View>
                        <View>
                            <Image style={{width:25, height:25, tintColor:'white',}} source={require('../../images/profile.png')}/>
                        </View>
                    </View>
                    <View>
                        <View style={styles.topTabNav}>
                            <View style={styles.tabMenu1}>
                                <Text style={styles.tabTitle}>Delivery</Text>
                                <Text style={styles.tabDesc}>30 Mins</Text>
                            </View>
                            <View style={styles.tabMenu2}>
                                <Text style={styles.tabTitle}>Takeaway</Text>
                                <Text style={styles.tabDesc}>Select Store</Text>
                            </View>
                            <View style={styles.tabMenu3}>
                                <Text style={styles.tabTitle}>Dine-in</Text>
                                <Text style={styles.tabDesc}>Select Store</Text>
                            </View>
                            <View style={styles.tabMenu4}>
                                <Text style={styles.tabTitle}>Deliver to train</Text>
                                <Text style={styles.tabDesc}>Next Station</Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.bannerSection}>
                    <Image style={styles.bannerImg} source={ require('../../images/home_banner.jpg')}/>
                </View>

                <View>
                    <Text style={{fontSize:20, marginVertical:10, fontWeight:'600',marginLeft:10 }}>What are you craving for?</Text>
                    <View style={styles.categorySection}>
             
                    <Category data={categoryData}/>
                   
                    </View>
                </View>
                <View>
                     <Text style={{fontSize:20, marginVertical:10, fontWeight:'600',marginLeft:10 }}>Offers for you</Text>
                    <ScrollView 
                        // style={{marginLeft:10}}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    >
                        <View style={{ 
                            marginLeft:14, 
                            width: 350,
                            height:55,
                            backgroundColor:'#0b470b', 
                            borderRadius:14, 
                            paddingHorizontal:15, 
                            flexDirection:'row',
                            justifyContent:'space-between',
                            alignItems:'center'
                            }}>
                            <View>
                                <Text style={{fontSize:16,color:'white'}}>Get 30 OFF + 100 cashback</Text>
                                <Text style={{width:210, fontSize:12,color:'white',}}
                               numberOfLines={1} ellipsizeMode="tail"
                                >Up To 30 Off + 100 cashback on orders of</Text>
                            </View>
                            <View>
                                <View style={{width:60, height:30, borderWidth:0.5, borderRadius:5, borderColor:'#f2f2f2',alignItems:'center',justifyContent:'center'}}>
                                    <Text style={{color:'white'}}>View</Text>
                                </View>
                            </View>
                        </View>

                            <View style={{ 
                            marginLeft:14, 
                            width: 350,
                            height:55,
                            backgroundColor:'#792a13', 
                            borderRadius:14, 
                            paddingHorizontal:15, 
                            flexDirection:'row',
                            justifyContent:'space-between',
                            alignItems:'center'
                            }}>
                            <View>
                                <Text style={{fontSize:16,color:'white'}}>Get 30 OFF + 100 cashback</Text>
                                <Text style={{width:210, fontSize:12,color:'white',}}
                               numberOfLines={1} ellipsizeMode="tail"
                                >Up To 30 Off + 100 cashback on orders of</Text>
                            </View>
                            <View>
                                <View style={{width:60, height:30, borderWidth:0.5, borderRadius:5, borderColor:'#f2f2f2',alignItems:'center',justifyContent:'center'}}>
                                    <Text style={{color:'white'}}>View</Text>
                                </View>
                            </View>
                        </View>

                        <View style={{ 
                            marginLeft:14, 
                            width: 350,
                            height:55,
                            backgroundColor:'#454e0f', 
                            borderRadius:14, 
                            paddingHorizontal:15, 
                            flexDirection:'row',
                            justifyContent:'space-between',
                            alignItems:'center'
                            }}>
                            <View>
                                <Text style={{fontSize:16,color:'white'}}>Get 30 OFF + 100 cashback</Text>
                                <Text style={{width:210, fontSize:12,color:'white',}}
                               numberOfLines={1} ellipsizeMode="tail"
                                >Up To 30 Off + 100 cashback on orders of</Text>
                            </View>
                            <View>
                                <View style={{width:60, height:30, borderWidth:0.5, borderRadius:5, borderColor:'#f2f2f2',alignItems:'center',justifyContent:'center'}}>
                                    <Text style={{color:'white'}}>View</Text>
                                </View>
                            </View>
                        </View>
                       
                    </ScrollView>
                </View>
                <View style={{marginVertical:20}}>
                   <View>
                    <Image style={{width:'100%', height:150, objectFit:'fill'}}source={require('../../images/offer.jpg')}/>
                   </View>
                   <View>
                        <ScrollView 
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={{backgroundColor:'white',padding:20,}}
                        >
                            {/* <View style={{width:340, height:340, marginRight:15, borderRadius:15, backgroundColor:'white', }}> */}
                                
                            <Image style={{width:340, height:340, borderRadius:15, marginRight:15,elevation:10,}} source={require('../../images/category_images/pizza3.jpg')}/>
                            {/* </View> */}
                             <Image style={{width:340, height:340, borderRadius:15, marginRight:15,elevation:10,}} source={require('../../images/category_images/pizza3.jpg')}/>
                             <Image style={{width:340, height:340, borderRadius:15, marginRight:15,elevation:10,}} source={require('../../images/category_images/pizza3.jpg')}/>
                            {/* <View style={{width:340, height:340, marginRight:15, borderWidth:2,borderRadius:15,}}>

                            </View> */}
                        </ScrollView>
                   </View>
                </View>
            </View>
          </ScrollView>
        </SafeAreaView>
</SafeAreaProvider>
    )
}

export default Home

const styles = StyleSheet.create({

    container: {
        flex:1,
    },
    scrollContent: { 
        paddingBottom: 20,
    },
    topBar:{
        marginTop:'10%',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        backgroundColor:'#270000',
        padding:8,
        
    },
    topTabNav:{
        flexDirection:'row',
        justifyContent:'center',
        // alignItems:'center',
      paddingVertical:6,
      backgroundColor:'#270000',
      
    },
    tabMenu1:{
        borderColor:'gray',
        borderWidth:1,
        borderTopLeftRadius:5,
        borderBottomLeftRadius:5,
        paddingVertical:5,
        paddingHorizontal:15,
        
    },
    tabMenu2:{
        borderColor:'gray',
        borderTopWidth:1,
        borderBottomWidth:1,
        paddingVertical:5,
        paddingHorizontal:15,
    },
    tabMenu3:{
        borderColor:'gray',
        borderTopWidth:1,
        borderBottomWidth:1,
        borderLeftWidth:1,
        paddingVertical:5,
        paddingHorizontal:15,
    },
    tabMenu4:{
        borderColor:'gray',
        borderWidth:1,
        borderTopRightRadius:5,
        borderBottomRightRadius:5,
        paddingVertical:5,
        paddingHorizontal:15,
    },
    tabTitle:{
        fontSize:16,
        color:'white',
        fontWeight:'400',
        opacity:0.9,
        alignSelf:'center',
    },
    tabDesc:{
        fontSize:10,
         color:'white',
        fontWeight:'400',
        opacity:0.7,
        alignSelf:'center',
    },
    
    bannerSection:{
        backgroundColor:'#ff8282',
        height: 500,
        justifyContent:'center',
        alignItems:'center',
    },
    bannerImg:{
        // backgroundColor:'#ff8282',
        height: 500,
        width:'100%',
        objectFit:'fill',
        justifyContent:'center',
        alignItems:'center',
    },
    categorySection:{
        flexDirection:'row',
        flexWrap:'wrap',
        gap:30,
        justifyContent:'space-evenly',
        marginVertical:10,
    },
    
})