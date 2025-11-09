package com.swifttrade.service;

import com.swifttrade.model.MarketTick;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.util.Random;

@Service
public class MarketDataService {
    private final SimpMessagingTemplate template;
    private final Random random = new Random();
    private double price = 100.0;

    public MarketDataService(SimpMessagingTemplate template) {
        this.template = template;
    }

    @Scheduled(fixedRate = 1000)
    public void sendTick() {
        price += random.nextGaussian();
        template.convertAndSend("/topic/market", new MarketTick("AAPL", Math.round(price * 100.0) / 100.0, System.currentTimeMillis()));
    }
}
