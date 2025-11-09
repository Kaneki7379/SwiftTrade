import { useEffect, useState } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

export function useStomp(endpoint) {
  const [client, setClient] = useState(null);

  useEffect(() => {
    const sock = new SockJS(endpoint);
    const stomp = Stomp.over(sock);
    stomp.debug = () => {};
    stomp.connect({}, () => setClient(stomp));
    return () => stomp.disconnect();
  }, [endpoint]);

  return client;
}
