class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
  }
}

class ValidationError extends AppError {
  constructor(message = "Validation error") {
    super(message, 400);
  }
}

class ExistsError extends AppError {
  constructor(message = "Already exists") {
    super(message, 409);
  }
}

class NotFoundError extends AppError {
  constructor(message = "Not found") {
    super(message, 404);
  }
}

class DatabaseError extends AppError {
  constructor(message = "Database error") {
    super(message, 500);
  }
}

export { AppError, ValidationError, ExistsError, NotFoundError, DatabaseError };
