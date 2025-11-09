package com.swifttrade.model;

public class Order {
    public String symbol;
    public String side;
    public double quantity;

    @Override
    public String toString() {
        return side + " " + quantity + " of " + symbol;
    }
}
