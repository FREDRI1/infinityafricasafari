import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const footerContactSettingsSchema = z.object({
  phonePrimary: z.string().trim().max(40),
  phoneSecondary: z.string().trim().max(40),
  email: z.union([z.literal(""), z.string().trim().email().max(254)]),
  address: z.string().trim().max(300),
});

export type FooterContactSettings = z.infer<typeof footerContactSettingsSchema>;

export const defaultFooterContactSettings: FooterContactSettings = {
  phonePrimary: "+41 79 400 28 81",
  phoneSecondary: "+254 116 837982",
  email: "info@mangatoursandsafaris.com",
  address: "Arman Complex, opposite Diani Sea Lodge, Diani, Kenya",
};

export async function getFooterContactSettings(): Promise<FooterContactSettings> {
  const setting = await prisma.websiteSetting.findUnique({
    where: { key: "footerContactSettings" },
    select: { value: true },
  });
  if (!setting) return defaultFooterContactSettings;

  const parsed = footerContactSettingsSchema.safeParse(setting.value);
  if (!parsed.success) {
    console.error("Stored footer contact settings are invalid.", parsed.error);
    throw new Error("Footer contact settings could not be loaded.");
  }
  return parsed.data;
}
