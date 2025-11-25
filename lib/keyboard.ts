import { LanguageKey } from "./types";

export const KEYBOARD_LAYOUT: Record<LanguageKey, string[]> = {
  english: ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
  urdu: [
    "چ ج ح خ ہ ھ و ع غ ف ق ث ص ض",
    "گ ک م ں ن ت ا ل ب ی ے س ش",
    "پ ٹ د ڈ ذ ر ڑ ز ژ ط ظ",
  ],
  farsi: [
    "چ ج ح خ ه ع غ ف ق ث ص ض",
    "گ ک م ن ت ا ل ب ی س ش",
    "و پ د ذ ر ز ژ ط ظ",
  ],
  arabic: [
    "د ج ح خ ه ع غ ف ق ث ص ض",
    "ط ك م ن ت ا ل ب ي س ش",
    "د ظ ز و ة ر ء ذ",
  ],
  
};