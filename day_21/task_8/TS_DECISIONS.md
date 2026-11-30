# TypeScript Strict Mode Decisions

## 1. noImplicitAny

**Enabled:** true

**Purpose:** Prevents parameters and variables from implicitly receiving the any type.

**Reason:** Explicit types improve code readability, maintainability and type safety.

## 2. strictNullChecks

**Enabled:** true

**Purpose:** Requires handling null and undefined values before using them.

**Reason:** Prevents runtime errors caused by accessing properties or methods on null or undefined values.

## 3. strictFunctionTypes

**Enabled:** true

**Purpose:** Checks function parameter compatibility when assigning functions to other function types.

**Reason:** Prevents unsafe function assignments where a function may receive an incompatible argument.

## 4. noUncheckedIndexedAccess

**Enabled:** true

**Purpose:** Adds undefined to the types of potentially missing indexed properties and array elements.

**Reason:** Prevents unsafe array and object index access without checking whether the value exists.

## Conclusion

All four compiler options are enabled to improve type safety and catch potential errors during development rather than at runtime.

The strict option is enabled to activate TypeScript's strict type-checking family. noUncheckedIndexedAccess is enabled separately because it is not included in strict.