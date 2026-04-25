Unit Test Plan for Sprint 3 (BokoHunter)

## Zunain Nazir

Features being unit-tested: Search Functionality and Spontaneous Event Generation

Code to Test: useDebounce hook, Supabase RPC API call, Deno Edge Function, Gemini API Reponse Parser

1. SearchService.fetchSearchResults(searchTerm)

    Testing Focus: The API call execution and error handling.
    Fields Used: searchTerm (String).
    Return Objects: Assert that the method returns a mapped Array of objects containing exactly { id: String, title_or_name: String, search_type: String, extra_info: String }.
    Scenarios to Test: 
        Returns a properly structured array when the RPC call succeeds.
        Returns an empty array [] when search_term is under 2 characters or undefined.
        Catches and returns a defined error object when the Supabase network request fails.

2. useDebounce(value, delay) Hook

    Testing Focus: Time-based state updates.
    Fields Used: value (String), delay (Integer).
    Return Objects: debouncedValue (String).
    Scenarios to Test: Ensure the returned debouncedValue does not update until the exact millisecond delay has passed without further input modifications.

3. fetchAndEncodeImage(url)

    Testing Focus: Network fetching and Base64 encoding.
    Fields Used: url (String).
    Return Objects: Must return an object structured as { inlineData: { data: String, mimeType: String } }.
    Scenarios to Test: Successfully formats a PNG URL to image/png and a JPEG URL to image/jpeg.

4. Deno.serve POST Handler (API Call)

    Testing Focus: HTTP routing, CORS headers, API payload processing, and AI safety guardrails.
    Fields Used: JSON Request Body { lat: Number, lng: Number }.
    Return Objects: HTTP Response Object containing JSON.stringify({ success: true, eventDetails: Object }) or JSON.stringify({ error: String }).
    Scenarios to Test:
        Returns a 405 Method Not Allowed when receiving a GET request.
        Returns a 500 status with a safety block error message if geminiData.candidates is empty.
        Returns a 200 status with the full database row object (newDbEvent) when all API calls succeed.

## Anubhav Dhungana

Features being unit-tested: Authentication Identity, Post Data Integrity, and Coordinate Persistence.

Code to Test: authWrapper utility, photoService, and SignUpScreen logic.

1. authWrapper.getUserId()

    Testing Focus: Session object parsing and identity retrieval.
    Fields Used: session.user.id (String).
    Return Objects: Returns a UUID String if a valid session exists, or null if unauthenticated.
    Scenarios to Test:
        Returns the correct UUID when a mocked Supabase session is present.
        Returns null when the session is empty or undefined.

2. photoService.submitPost(uri, metadata)

    Testing Focus: Complex metadata mapping and database record synchronization.
    Fields Used: uri (String), metadata (Object: { title, user_id, latitude, longitude }).
    Return Objects: { success: boolean, data: { photo: Object, post: Object } }.
    Scenarios to Test:
        Verify the return object contains the same latitude and longitude provided in input.
        Verify the user_id is correctly associated with both records in the return data.

3. SignUpScreen.handleSignUp() Logic

    Testing Focus: Profile synchronization between Auth and Public tables.
    Fields Used: email (String), password (String), name (String).
    Return Objects: Success/Error state updates.
    Scenarios to Test:
        Verify that a successful auth.signUp triggers a subsequent profiles table insertion.
        Ensure serverError state is populated if TxState email validation fails.