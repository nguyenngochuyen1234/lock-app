import React, { useState } from "react";
import {
    Alert,
    Button,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import {
    DeviceActivitySelectionView,
    requestAuthorization,
} from "react-native-device-activity";

export default function LockAppScreen() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [selection, setSelection] = useState<string | null>(null);

  // 1. Yêu cầu quyền truy cập Screen Time (Family Controls)
  const handleRequestPermission = async () => {
    try {
      const status = await requestAuthorization();
      if (status === "authorized" || status === "approved") {
        setIsAuthorized(true);
        Alert.alert("Thành công", "Đã cấp quyền Screen Time");
      } else {
        Alert.alert("Thất bại", `Quyền bị từ chối: ${status}`);
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Lỗi", "Không thể yêu cầu quyền Screen Time");
    }
  };

  // 2. Xử lý khi người dùng chọn danh sách App để khóa
  const handleSelectionChange = (event: any) => {
    // Apple trả về một chuỗi token (selection id) thay vì tên/bundleId thực của App
    // Điều này để bảo vệ quyền riêng tư của người dùng
    const token = event.nativeEvent.familyActivitySelection;
    setSelection(token);
    console.log("User selected apps token:", token);
  };

  // 3. Khóa các app đã chọn
  const handleLockApps = () => {
    if (!selection) {
      Alert.alert("Lỗi", "Vui lòng chọn ít nhất 1 app trước khi khóa");
      return;
    }

    // GỌI API NATIVE ĐỂ KHÓA APP DỰA TRÊN SELECTION TOKEN
    // Lưu ý: Việc khóa thực sự yêu cầu tạo thêm Shield Configuration Extension
    // trong native Xcode (bằng Swift). Dưới đây là mô phỏng logic gọi API nếu
    // bạn đã setup Native Extension.
    try {
      // Giả thiết hook/function updateShield từ thư viện hoặc module native của bạn
      // DeviceActivity.updateShield({ ... })
      Alert.alert("Thành công", "Đã thiết lập khóa các app được chọn!");
    } catch (e) {
      Alert.alert("Lỗi", "Có lỗi xảy ra khi khóa app");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tính năng Khóa App (Screen Time)</Text>

      {!isAuthorized ? (
        <View style={styles.center}>
          <Text style={styles.desc}>
            Để khóa App trên iOS, ứng dụng cần quyền truy cập Screen Time
            (Family Controls).
          </Text>
          <Button
            title="Cấp quyền Screen Time"
            onPress={handleRequestPermission}
          />
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.desc}>
            Vui lòng chọn các App bạn muốn khóa từ danh sách hệ thống:
          </Text>

          {/* Hiển thị Picker UI của Apple */}
          <View style={styles.pickerContainer}>
            <DeviceActivitySelectionView
              familyActivitySelection={selection}
              onSelectionChange={handleSelectionChange}
              style={{ flex: 1 }}
            />
          </View>

          <Button
            title="Khóa các ID đã chọn"
            onPress={handleLockApps}
            color="#FF3B30"
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFA" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  content: { flex: 1, padding: 20 },
  desc: { fontSize: 16, textAlign: "center", marginBottom: 20, color: "#333" },
  pickerContainer: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 10,
    marginVertical: 20,
    overflow: "hidden",
  },
});
