package com.swifttrade.model;

public class MarketTick {
    public String symbol;
    public double price;
    public long timestamp;

    public MarketTick(String symbol, double price, long timestamp) {
        this.symbol = symbol;
        this.price = price;
        this.timestamp = timestamp;
    }
}
