import { Page, Route, Request } from '@playwright/test';

type StubFunction = (request: Request) => any;
type Stub = Record<string, any> | StubFunction;
type Operation = {
  url: string;
  method: string;
  stub: Stub | Stub[];
};

export type Operations = Record<string, Operation>;
export type RequestsMap = Record<string, Request[]>;

/**
 * This utility function intercepts REST API calls made by the application under test.
 * It allows you to define mock responses for specific endpoints, either as static
 * objects, arrays of objects (for sequential responses), or functions that generate
 * dynamic responses based on the incoming request.
 * Example usage:
 * await interceptRest(page,{getUser: {url: '/\*//*//api/user', method: 'GET',stub: { id: 1, name: 'Alice' },},
 * await interceptRest(page,{updateUser: {url: '/\*//*//api/user',method: 'PUT',stub: [{ success: true }, // first call { success: false }, // second call],},
 * await interceptRest(page,{dynamicCreate: {url: '/\*//*//api/create',method: 'POST',stub: (req) => {const body = req.postDataJSON();return { message: `Created ${body.name}` };}}
 * @param page 
 * @param operations 
 * @returns 
 */
export async function interceptRest(
  page: Page,
  operations: Operations
): Promise<RequestsMap> {
  const requests: RequestsMap = {};

  for (const name of Object.keys(operations)) {
    requests[name] = [];
    const { url, method, stub } = operations[name];
    const stubQueue = Array.isArray(stub) ? [...stub] : null; // Clone to avoid mutation

    await page.route(url, async (route: Route, request: Request) => {
      if (request.method().toLowerCase() !== method.toLowerCase()) {
        return route.continue();
      }

      requests[name].push(request);
      const numberOfCalls = requests[name].length;

      // Log the incoming request
      console.log(`🟡 [Intercepted] ${method.toUpperCase()} ${request.url()}`);
      if (request.postData()) {
        console.log(`📦 Request Body:`, request.postData());
      }

      const respond = async (data: any) => {
        console.log(`✅ Responding to ${name} [Call #${numberOfCalls}]:`, data);
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(data),
        });
      };

      // Function-based dynamic stub
      if (typeof stub === 'function') {
        const result = await stub(request);
        return respond(result);
      }

      // Single static response object
      if (!Array.isArray(stub)) {
        return respond(stub);
      }

      // Array of stubs (sequential)
      if (stubQueue) {
        if (numberOfCalls > stubQueue.length) {
          throw new Error(
            `Your test is calling the "${name}" operation for the ${numberOfCalls} time, but only ${stubQueue.length} stub responses were provided.`
          );
        }

        const stubForRequest = stubQueue.shift();

        if (typeof stubForRequest === 'function') {
          const result = await stubForRequest(request);
          return respond(result);
        } else {
          return respond(stubForRequest);
        }
      }
    });
  }

  return requests;
}
