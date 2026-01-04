import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addAlert } from "../redux/slices/alertSlice";
import { useNavigation } from "@react-navigation/native";

export default function PaymentCancel() {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  useEffect(() => {
    dispatch(addAlert({
      id: Date.now(),
      type: "warning",
      title: "⚠️ Payment cancelled",
      message: "Your booking was not completed",
      timeout: 3000,
    }));

    navigation.navigate("Dashboard");
  }, []);

  return null;
}
