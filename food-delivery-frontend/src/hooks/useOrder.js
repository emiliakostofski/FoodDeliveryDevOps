import {useCallback, useEffect, useState} from "react";
import orderRepository from "../repository/orderRepository.js";

const useOrder = () => {
    const [order, setOrder] = useState(null);

    // TODO: Implement this.
    const fetchPendingOrder = useCallback(() => {
        setOrder(null);
        orderRepository
            .findPending()
            .then((response)=>setOrder(response.data))
            .catch((error)=>console.log(error));

    }, []);

    // TODO: Implement this.
    const confirmPendingOrder = useCallback(() => {
        console.log("confirm");
        orderRepository
            .confirmPendingOrder()
            .then(()=>fetchPendingOrder())
            .catch((error)=>console.log(error));
    }, [fetchPendingOrder]);

    // TODO: Implement this.
    const cancelPendingOrder = useCallback(() => {
        orderRepository
            .confirmPendingOrder()
            .then(()=>fetchPendingOrder())
            .catch((error)=>console.log(error));
    }, [fetchPendingOrder]);

    useEffect(() => {
        // TODO: Implement this.
        fetchPendingOrder();
    }, [fetchPendingOrder]);

    return {order, fetchPendingOrder, confirmPendingOrder, cancelPendingOrder};
};

export default useOrder;