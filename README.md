# Dependency Inversion Principle (DIP) Demo

This project demonstrates the Dependency Inversion Principle using React + Vite + TypeScript with a Todo application.

## 🧭 What is DIP?

The Dependency Inversion Principle states: *High-level modules should not depend on low-level modules. Both should depend on abstractions.*

In this project:
- **High-level module**: `TodoList` component (UI/business logic)
- **Low-level modules**: `ApiTodoService` and `MockTodoService` (data services)
- **Abstraction**: `ITodoService` interface

## 🏗️ Project Structure

```
src/
├── services/
│   ├── ITodoService.ts      # Interface (abstraction)
│   ├── ApiTodoService.ts    # API implementation
│   └── MockTodoService.ts   # Mock implementation
├── context/
│   └── ServiceContext.tsx   # Dependency injection via React Context
├── components/
│   ├── TodoList.tsx         # High-level component
│   └── TodoItem.tsx         # UI component
├── App.tsx                  # Main app with service provider
└── main.tsx                 # Entry point
```

## 🚀 How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open your browser to the displayed URL (usually http://localhost:5173)

## 🧪 Testing

Run tests to see how DIP makes testing easier:

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui
```

The test demonstrates how easy it is to test with different service implementations thanks to the abstraction layer.

## 🔄 How DIP is Implemented

1. **Abstraction**: `ITodoService` interface defines the contract
2. **High-level module**: `TodoList` depends only on `ITodoService`, not concrete implementations
3. **Dependency injection**: Services are injected via React Context (`ServiceProvider`)
4. **Inversion of control**: Components don't create their own dependencies

## 🧪 Benefits Demonstrated

- **Testability**: Easy to swap `MockTodoService` for testing
- **Flexibility**: Switch between API and mock without changing `TodoList`
- **Loose coupling**: Components depend on abstractions, not concrete classes
- **Single responsibility**: Each service has one clear purpose

## 🎯 Try It Out

- Toggle the checkbox to switch between API service (with simulated network delay) and Mock service
- Add new todos and toggle their completion status
- Notice how the same `TodoList` component works with different service implementations

## 🔧 Service Implementations

The project includes three different service implementations:

1. **ApiTodoService**: Simulates real API calls with network delays
2. **MockTodoService**: Fast, synchronous implementation for testing
3. **TestTodoService**: Deterministic service for unit testing

All implement the same `ITodoService` interface, demonstrating the power of DIP.

## 📚 Learn More

- [Baeldung: System Design: Dependency Inversion Principle](https://www.baeldung.com/cs/dip)
- [LogRocket: Understanding the dependency inversion principle (DIP)](https://blog.logrocket.com/dependency-inversion-principle/)
- [Wikipedia: Dependency inversion principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle)
