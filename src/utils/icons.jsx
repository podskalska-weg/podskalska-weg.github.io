import React from 'react';
import {
  Cpu, HardDrive, Monitor, Zap, Fan, Shield, Terminal, Layers, Box, Cloud,
  Wifi, Battery, Award, TriangleAlert, CircleCheck, CircleX, CircleHelp,
  Gamepad2, Smartphone, Server, Lock, User, Users, Clock, Flame, Wrench,
  Sliders, Activity, Database, Disc, Compass, Key, Anchor, Coffee, Truck,
  ShoppingCart, Film, Camera, Mic, Headphones, Printer, Mouse, Keyboard,
  Cable, Globe, Rocket, Car, Tv, CreditCard, Sparkles, BookOpen,
  Image as ImageIcon, Crosshair, RefreshCw, Info, FileText, Trash2, Copy,
  Play, PenLine, Plus, Download, Upload, Search, ChevronLeft, ChevronRight,
  Maximize2, Minimize2, List, ExternalLink, Settings, Save, ArrowUp,
  ArrowDown, Eye, Code, Check, X, Pointer, LogIn, LogOut, History,
  RotateCcw, CloudOff, ShieldCheck,
} from 'lucide-react';

// Mapa ikon 100% zpětně kompatibilní s již uloženými prezentacemi ve Firebase
export const ICON_MAP = {
  Cpu, HardDrive, Monitor, Zap, Fan, Shield, Terminal, Layers, Box, Cloud,
  Wifi, Battery, Award,
  AlertTriangle: TriangleAlert,
  CheckCircle: CircleCheck,
  XCircle: CircleX,
  HelpCircle: CircleHelp,
  Gamepad2, Smartphone, Server, Lock, User, Users, Clock, Flame, Wrench,
  Sliders, Activity, Database, Disc, Compass, Key, Anchor, Coffee, Truck,
  ShoppingCart, Film, Camera, Mic, Headphones, Printer, Mouse, Keyboard,
  Cable, Globe, Rocket, Car, Tv, CreditCard, Sparkles, BookOpen, ImageIcon,
  Crosshair, RefreshCw, Info, FileText, Trash2, Copy, Play,
  Edit3: PenLine,
  Plus, Download, Upload, Search, ChevronLeft, ChevronRight, Maximize2,
  Minimize2, List, ExternalLink, Settings, Save, ArrowUp, ArrowDown, Eye,
  Code, Check, X, Pointer, LogIn, LogOut, History, RotateCcw, CloudOff,
  ShieldCheck,
};

export const ICON_CATEGORIES = [
  {
    name: 'Hardware & PC',
    icons: [
      'Cpu', 'HardDrive', 'Monitor', 'Zap', 'Fan', 'Box', 'Disc', 'Database',
      'Server', 'Battery', 'Cable', 'Mouse', 'Keyboard', 'Headphones',
      'Printer', 'Camera', 'Mic',
    ],
  },
  {
    name: 'Systém & Sítě',
    icons: [
      'Terminal', 'Layers', 'Cloud', 'Wifi', 'Globe', 'Shield', 'Lock', 'Key',
      'User', 'Users', 'Sliders', 'Activity', 'RefreshCw',
    ],
  },
  {
    name: 'Analogie & Symboly',
    icons: [
      'Sparkles', 'AlertTriangle', 'CheckCircle', 'XCircle', 'HelpCircle',
      'Award', 'Clock', 'Flame', 'Wrench', 'Compass', 'Anchor', 'Coffee',
      'Truck', 'ShoppingCart', 'Film', 'Gamepad2', 'Smartphone', 'Rocket',
      'Car', 'Tv', 'CreditCard', 'Crosshair',
    ],
  },
];

const ICON_VARIANTS = {
  cyan: 'bg-[#00d2ff]/15 text-[#00d2ff] border-[#00d2ff]/30 shadow-[0_0_15px_rgba(0,210,255,0.15)]',
  slate: 'bg-slate-800 text-slate-300 border-slate-700',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  rose: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

export function UnifiedIcon({ name, size = 24, className = '', variant = 'cyan' }) {
  const IconComponent = ICON_MAP[name] || Cpu;
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl border p-2.5 transition-all ${
        ICON_VARIANTS[variant] || ICON_VARIANTS.cyan
      } ${className}`}
    >
      <IconComponent size={size} strokeWidth={2} />
    </div>
  );
}
