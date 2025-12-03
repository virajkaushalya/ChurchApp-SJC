import React, { useState, useRef } from "react";
import {
  TouchableOpacity,
  View,
  Image,
  Modal,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import LottieView from "lottie-react-native";

const Refresh = () => {
  const [showRefreshPopup, setShowRefreshPopup] = useState(false);
  const animation = useRef();

  const openRefresh = () => {
    setShowRefreshPopup(true);
    setTimeout(() => hideModal(), 3100);
  };

  const closeRefresh = () => {
    setShowRefreshPopup(false);
  };

  const hideModal = () => setShowRefreshPopup(false);

  return (
    <View style={{ flexDirection: "row", marginEnd: "8%" }}>
      <TouchableOpacity onPress={openRefresh}>
        <Image
          style={{ width: 32, height: 32, marginEnd: "16%" }}
          source={require("../assets/refresh.png")}
        />
      </TouchableOpacity>
      <Modal visible={showRefreshPopup} animationType="slide" transparent>
        <TouchableWithoutFeedback onPress={closeRefresh}>
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <LottieView
              autoPlay
              ref={animation}
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: "#fff",
              }}
              source={require("../assets/animation/update.json")}
            />
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    width: "80%",
    alignSelf: "center",
  },
});

export default Refresh;
