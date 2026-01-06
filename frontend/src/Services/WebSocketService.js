import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { toast } from "react-toastify";

let client = null;
let connected = false;
let subscribed = false; // ✅ track if subscription is already done

export const connectWebSocket = () => {
    if (connected && subscribed) return; // already connected & subscribed

    if (!client) {
        client = new Client({
            webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
            reconnectDelay: 5000,
            onConnect: () => {
                connected = true;
                console.log("✅ WebSocket connected");

                if (!subscribed) {
                    client.subscribe("/topic/parcel-notifications", (msg) => {
                        const notification = JSON.parse(msg.body);
                        const action = (notification.action || "").toUpperCase();

                        switch (action) {
                            case "CREATED":
                                toast.info(notification.message, { autoClose: 3000 });
                                break;
                            case "UPDATED":
                                toast.success(notification.message, { autoClose: 3000 });
                                break;
                            case "DELETED":
                                toast.error(notification.message, { autoClose: 3000 });
                                break;
                            default:
                                toast.info(notification.message, { autoClose: 3000 });
                        }
                    });
                    subscribed = true; // ✅ mark subscription done
                }
            },
        });
    }

    client.activate();
};
