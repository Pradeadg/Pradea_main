import { copyToClipboard } from "../utils/clipboard.ts";

console.log("=== TASK-062 Verification: Resilient Clipboard Copy Utility ===\n");

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
  }
}

// Helper to simulate browser DOM mock environment
function createMockEnvironment() {
  const originalNavigator = globalThis.navigator;
  const originalDocument = globalThis.document;

  return {
    restore() {
      if (originalNavigator) {
        Object.defineProperty(globalThis, "navigator", {
          value: originalNavigator,
          writable: true,
          configurable: true,
        });
      } else {
        // @ts-expect-error - cleanup mock
        delete globalThis.navigator;
      }

      if (originalDocument) {
        Object.defineProperty(globalThis, "document", {
          value: originalDocument,
          writable: true,
          configurable: true,
        });
      } else {
        // @ts-expect-error - cleanup mock
        delete globalThis.document;
      }
    },
  };
}

async function runTests() {
  const env = createMockEnvironment();

  try {
    // 1. Test Modern Async Clipboard API Success
    console.log("--- 1. Modern Async Clipboard API Success ---");
    let writtenText = "";
    Object.defineProperty(globalThis, "navigator", {
      value: {
        clipboard: {
          writeText: async (text: string) => {
            writtenText = text;
            return Promise.resolve();
          },
        },
      },
      writable: true,
      configurable: true,
    });

    const result1 = await copyToClipboard("pradea.dg@gmail.com");
    assert(result1 === true, "copyToClipboard returns true when navigator.clipboard succeeds");
    assert(writtenText === "pradea.dg@gmail.com", "Text was accurately written to navigator.clipboard");

    // 2. Test Fallback when navigator.clipboard.writeText rejects
    console.log("\n--- 2. Fallback on Async Clipboard Rejection ---");
    const mockState = {
      execCommandCalled: false,
      appendedElement: null as any,
      removedElement: null as any,
    };

    Object.defineProperty(globalThis, "navigator", {
      value: {
        clipboard: {
          writeText: async () => {
            throw new Error("Clipboard permission denied");
          },
        },
      },
      writable: true,
      configurable: true,
    });

    Object.defineProperty(globalThis, "document", {
      value: {
        createElement: (tag: string) => {
          return {
            tagName: tag.toUpperCase(),
            value: "",
            style: {},
            setAttribute: () => {},
            focus: () => {},
            select: () => {},
            setSelectionRange: () => {},
          };
        },
        body: {
          appendChild: (el: any) => {
            mockState.appendedElement = el;
            return el;
          },
          removeChild: (el: any) => {
            mockState.removedElement = el;
            return el;
          },
        },
        execCommand: (command: string) => {
          if (command === "copy") {
            mockState.execCommandCalled = true;
            return true;
          }
          return false;
        },
      },
      writable: true,
      configurable: true,
    });

    const result2 = await copyToClipboard("pradea.dg@gmail.com");
    assert(result2 === true, "copyToClipboard returns true via fallback when navigator.clipboard throws");
    assert(mockState.execCommandCalled, "document.execCommand('copy') was triggered in fallback");
    assert(mockState.appendedElement !== null && mockState.appendedElement.value === "pradea.dg@gmail.com", "Textarea element created and value populated with target text");
    assert(mockState.removedElement === mockState.appendedElement, "Textarea element cleaned up from document.body");

    // 3. Test Fallback when navigator.clipboard is unavailable (restricted webview / non-HTTPS)
    console.log("\n--- 3. Fallback when navigator.clipboard is undefined ---");
    mockState.execCommandCalled = false;
    Object.defineProperty(globalThis, "navigator", {
      value: {},
      writable: true,
      configurable: true,
    });

    const result3 = await copyToClipboard("+62 858-1969-9796");
    assert(result3 === true, "copyToClipboard returns true via textarea fallback when navigator.clipboard is undefined");
    assert(mockState.execCommandCalled, "document.execCommand('copy') was executed successfully");

    // 4. Test Failure Handling when both APIs fail or throw
    console.log("\n--- 4. Graceful Error Handling When Both Methods Fail ---");
    Object.defineProperty(globalThis, "document", {
      value: {
        createElement: () => {
          throw new Error("DOM write error");
        },
      },
      writable: true,
      configurable: true,
    });

    const result4 = await copyToClipboard("fallback-fail-test");
    assert(result4 === false, "copyToClipboard returns false without throwing when both approaches fail");

    // 5. Test Non-Browser Environment (navigator and document undefined)
    console.log("\n--- 5. Non-Browser / Server-Side Environment ---");
    // @ts-expect-error - test undefined globals
    delete globalThis.navigator;
    // @ts-expect-error - test undefined globals
    delete globalThis.document;

    const result5 = await copyToClipboard("server-environment");
    assert(result5 === false, "copyToClipboard returns false safely in non-browser environment");

    // 6. Test Invalid Input handling
    console.log("\n--- 6. Parameter Validation ---");
    // @ts-expect-error - testing invalid parameter type
    const result6 = await copyToClipboard(null);
    assert(result6 === false, "copyToClipboard handles non-string input safely");
  } finally {
    env.restore();
  }

  console.log(`\nTASK-062 Test Results: ${passed} passed, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
