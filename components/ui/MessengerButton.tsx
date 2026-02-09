"use client";

import { MessageCircle } from "lucide-react";

export function MessengerButton() {
  return (
    <a
      href="https://m.me/ngoc.bap"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat với chúng tôi qua Messenger"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50
        w-14 h-14 rounded-full bg-dusty-rose text-white
        flex items-center justify-center
        shadow-[0_4px_16px_rgba(212,165,165,0.5)]
        hover:bg-dusty-rose-hover hover:scale-110
        active:scale-95
        transition-all duration-200"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
