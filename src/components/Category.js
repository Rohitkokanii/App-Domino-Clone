import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Category = ({ data }) => {
  return (

    <>

      {
        data.map((item) => {
          return(
          <View style={styles.container} key={item.id}>
            <View style={styles.outerBox}>
              <Image style={styles.img}
                source={(item.imgUrl)}
              />
            </View>
            <Text>{item.title}</Text>
          </View>
          )
        })
      }

      {/* <View style={styles.container}>
      <View style={styles.outerBox}>
        <Image style={styles.img}
            source={require(categoryData.imgUrl)}
            />
      </View>
      <Text>{data.title}</Text>
    </View> */}

    </>

  )
}

export default Category

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  outerBox: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 100,
    width: 100,
    borderRadius: 50,
    backgroundColor: '#cacaca'
  },
  img: {
    height: 95,
    width: 95,
    borderRadius: 45,
  }
})