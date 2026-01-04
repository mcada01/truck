import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addAlert } from "../redux/slices/alertSlice";
import { useNavigation } from "@react-navigation/native";

export default function PaymentSuccess() {
    const dispatch = useDispatch();
    const navigation = useNavigation();

    useEffect(() => {
        dispatch(addAlert({
            id: Date.now(),
            type: "success",
            title: "✅ Booking done",
            message: "Payment confirmed!",
            timeout: 3000,
        }));
        navigation.navigate("Dashboard");
    }, []);

    return null;
}
