import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default async () => {
  return (
    <section className="w-full pt-4 px-4 flex justify-between h-fit">
      <span className="text-3xl font-medium ">Notin</span>
      <HoverCard>
        <HoverCardTrigger>
          <Avatar>
            <AvatarFallback>US</AvatarFallback>
          </Avatar>
        </HoverCardTrigger>
        <HoverCardContent className="flex gap-2">
          <Avatar>
            <AvatarFallback>US</AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">Username</span>
            <span className="truncate text-xs">Username@mail.com</span>
          </div>
        </HoverCardContent>
      </HoverCard>
    </section>
  );
};
