import Image from "next/image";
import { Linkedin } from "lucide-react";
import type { TeamMember } from "@/content/team";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="group glass overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
        <Image
          src={member.image}
          alt={`${member.name}, ${member.role} at ClicknHub`}
          width={400}
          height={500}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="absolute right-3 top-3 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-brand-blue"
          >
            <Linkedin className="size-4" />
          </a>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-brand-blue">{member.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/60">{member.bio}</p>
      </div>
    </div>
  );
}
