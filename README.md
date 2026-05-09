# TabNavigatorApp — Залікова робота (Варіант 1)

Мобільний додаток на **React Native (Expo)** з нижньою навігацією на 4 вкладки:
**Головна**, **Пошук**, **Обране**, **Профіль**. Кожна вкладка має власний
екран із заголовком та іконкою, а між екранами реалізована передача параметрів.

## 📱 Функціональність

- Нижня панель навігації (Bottom Tab Navigator) з 4 вкладками.
- Унікальні іконки та заголовки для кожної вкладки.
- Стек-навігатори всередині кожної вкладки для переходу на додаткові екрани.
- Передача параметрів між екранами (в обидва боки):
  - `Home → HomeDetails` — передача обраного елемента списку.
  - `Search → SearchResults` — передача пошукового запиту та категорії.
  - `Favorites ↔ FavoritesDetails` — двостороння передача (видалення зі списку).
  - `Profile ↔ EditProfile` — двостороння передача (оновлення даних користувача).

## 🛠 Стек технологій

| Бібліотека | Версія | Призначення |
|---|---|---|
| Expo | 51.x | SDK і середовище запуску |
| React Native | 0.74.x | Кросплатформений UI-фреймворк |
| @react-navigation/native | 6.x | Навігаційний контейнер |
| @react-navigation/bottom-tabs | 6.x | Bottom Tab Navigator |
| @react-navigation/native-stack | 6.x | Стекова навігація |
| @expo/vector-icons | 14.x | Набір іконок Ionicons |

## 📂 Структура проєкту

```
TabNavigatorApp/
├── App.js                          # Точка входу
├── app.json                        # Конфігурація Expo
├── babel.config.js
├── package.json
├── README.md
├── assets/                         # Іконки та splash
└── src/
    ├── components/
    │   └── ItemCard.js             # Багаторазова картка елемента
    ├── constants/
    │   ├── colors.js               # Палітра кольорів
    │   └── data.js                 # Тестові дані
    ├── navigation/
    │   ├── AppNavigator.js         # Bottom Tab Navigator (4 вкладки)
    │   ├── HomeStack.js
    │   ├── SearchStack.js
    │   ├── FavoritesStack.js
    │   └── ProfileStack.js
    └── screens/
        ├── HomeScreen.js
        ├── HomeDetailsScreen.js
        ├── SearchScreen.js
        ├── SearchResultsScreen.js
        ├── FavoritesScreen.js
        ├── FavoritesDetailsScreen.js
        ├── ProfileScreen.js
        └── EditProfileScreen.js
```

## 🚀 Встановлення та запуск

### Передумови
- Node.js версії 18 або вище
- npm або yarn
- Застосунок **Expo Go** на смартфоні (Android / iOS)
  *або* емулятор Android Studio / Xcode iOS Simulator

### Кроки

```bash
# 1. Клонувати репозиторій
git clone https://github.com/Dmytrii-Pylypchuk/zalik.git
cd zalik/TabNavigatorApp

# 2. Встановити залежності
npm install

# 3. Запустити Expo dev-сервер
npm start
```

Після запуску у терміналі з'явиться QR-код. Відскануйте його через
Expo Go (Android) або камеру (iOS), і додаток запуститься на пристрої.

Альтернативні команди:
```bash
npm run android   # запуск на Android-емуляторі
npm run ios       # запуск на iOS-симуляторі (тільки macOS)
npm run web       # запуск у браузері
```

## 🧭 Навігація між екранами

| Звідки | Куди | Параметри |
|---|---|---|
| Home | HomeDetails | `item`, `source` |
| Search | SearchResults | `query`, `category` |
| Favorites | FavoritesDetails | `item`, `totalCount` |
| FavoritesDetails | Favorites | `removeId` |
| Profile | EditProfile | `user` |
| EditProfile | Profile | `updatedUser` |

## 👤 Автор

**Дмитрій Пилипчук** — студент 4 курсу, спеціальність 123 «Комп'ютерна інженерія».

Залікова робота з дисципліни **«Розробка інтерфейсів користувача»**, варіант №1.
