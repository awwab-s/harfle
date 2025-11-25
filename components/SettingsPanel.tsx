"use client";

import type { LanguageKey } from "@/lib/types";
import { LANGUAGE_LABEL } from "@/lib/config";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { englishFont, arabicFont } from "@/lib/fonts";

interface SettingsPanelProps {
  open: boolean;
  language: LanguageKey;
  onClose: () => void;
  onChangeLanguage: (lang: LanguageKey) => void;
}

export default function SettingsPanel({
  open,
  language,
  onClose,
  onChangeLanguage,
}: SettingsPanelProps) {
  const languages: LanguageKey[] = ["urdu", "arabic", "farsi"];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        className={`${arabicFont.className} w-72 bg-[#121213] border border-[#3a3a3c]`}
      >
        <DialogHeader>
          <DialogTitle className="text-left">Settings</DialogTitle>
        </DialogHeader>

        <div className="space-y-2 mt-2">
          <label className="block text-sm text-slate-200">Language</label>
          <Select
            value={language}
            onValueChange={(val) => onChangeLanguage(val as LanguageKey)}
          >
            <SelectTrigger className="bg-[#121213] border-[#3a3a3c] cursor-pointer transition-colors duration-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#121213] border-[#3a3a3c] text-white cursor-pointer transition-colors duration-200">
              {languages.map((l) => (
                <SelectItem key={l} value={l}>
                  {LANGUAGE_LABEL[l]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </DialogContent>
    </Dialog>
  );
}
