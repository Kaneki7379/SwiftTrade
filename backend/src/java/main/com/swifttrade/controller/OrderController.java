package com.swifttrade.controller;

import com.swifttrade.model.Order;
import com.swifttrade.service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public String placeOrder(@RequestBody Order order) {
        orderService.send(order);
        return "Order placed successfully!";
    }
}
