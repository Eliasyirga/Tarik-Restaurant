# Restaurant ERP — Flutter Mobile Application

## Overview

The `mobile/` workspace is reserved for the cross-platform **Flutter Mobile Client**, designed for handheld restaurant staff operations and kitchen tablet displays.

---

## 🎯 Target User Personas & Modules

1. **Waitstaff / Floor Captains**:
   - Handheld tabletop order entry
   - Real-time table status updates (Occupied, Available, Needs Cleaning)
   - Push notifications when kitchen marks dishes as "Ready"

2. **Kitchen Cooks & Chefs (KDS)**:
   - Tablet-optimized Kitchen Display System
   - Live ticket queue with prep timer alerts
   - One-tap bump bar to mark dishes cooking or ready

3. **Cashiers / Managers**:
   - Quick bill settlement & mobile payment recording
   - Daily sales summary and live order stream

---

## 🏗️ Architecture Blueprint

- **Framework**: Flutter (Dart)
- **State Management**: BLoC / Riverpod
- **Networking**: Dio with JWT interceptor & auto-token refresh
- **Real-Time Layer**: WebSockets (Socket.IO client) for instant order synchronization
- **Local Cache**: Hive / SharedPreferences for offline resilience

---

## 📅 Implementation Roadmap

The Flutter mobile application will be implemented in **Phase 8**, after the core ERP backend APIs and web management portal are fully established.
