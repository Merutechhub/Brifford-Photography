export function formatError(error: any): string {
  if (!error) return "An unexpected error occurred.";

  const message = typeof error === 'string' ? error : error.message || "";
  
  if (!message) return "An unexpected error occurred.";

  const lowerMessage = message.toLowerCase();

  // PostgreSQL / Supabase Error Translations
  if (lowerMessage.includes("duplicate key value violates unique constraint")) {
    if (lowerMessage.includes("slug")) {
      return "This URL slug is already taken. Please choose a different one.";
    }
    if (lowerMessage.includes("email")) {
      return "An account with this email address already exists.";
    }
    return "This item already exists. Please choose a unique name or identifier.";
  }

  if (lowerMessage.includes("invalid input syntax for type uuid")) {
    return "Invalid item reference provided.";
  }

  if (lowerMessage.includes("violates foreign key constraint")) {
    return "This item cannot be deleted because it is currently linked to other items.";
  }

  if (lowerMessage.includes("null value in column")) {
    return "A required field is missing. Please fill out all required fields.";
  }

  if (lowerMessage.includes("jwt expired")) {
    return "Your session has expired. Please log in again.";
  }

  if (lowerMessage.includes("new row for relation") && lowerMessage.includes("violates check constraint")) {
    return "The provided data is invalid. Please check your inputs.";
  }
  
  if (lowerMessage.includes("network_error") || lowerMessage.includes("failed to fetch")) {
    return "A network error occurred. Please check your connection and try again.";
  }

  // Auth specific
  if (lowerMessage.includes("invalid login credentials")) {
    return "Incorrect email or password. Please try again.";
  }

  // Fallback for known generic errors that are still safe to show but need sentence casing
  if (message.length < 50 && !message.includes("_") && !message.includes("\"")) {
    // Keep it if it looks like a normal sentence
    return message;
  }

  // Ultimate fallback to hide complex DB/Code traces
  return "An unexpected error occurred. Please try again or contact support.";
}
