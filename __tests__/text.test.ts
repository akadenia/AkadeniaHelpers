import { describe, it, expect, jest } from "@jest/globals"

import {
  uuidv4,
  convertSnakeToCamelCase,
  truncateText,
  fileNameFromPath,
  formatPosition,
  pluralizeOnCondition,
  replaceUnderscoreWithSpaces,
  replaceSpacesWithUnderscore,
  convertCamelToSnakeCase,
  convertKeyCasing,
  handleNullDisplay,
  capitalizeText,
  enforceCharacterLimit,
  isValidEmail,
  convertCamelToKebabCase,
  convertKebabToCamelCase,
  convertCamelCaseToReadableText,
  isAcronym,
  acronymToKebabCase,
  generateIDFromWord,
  generateWordFromId,
  generateSlugFromWordsWithID,
  extractIDfromSlug,
  abbreviateNumber,
  sanitizeLogMessage,
} from "../src/text"

it("uuidv4", () => {
  const uuid = uuidv4()

  expect(uuid).not.toBe(null)
})

it("convertSnakeToCamelCase", () => {
  let actual = convertSnakeToCamelCase("this_is_a_test")
  const expected = "thisIsATest"

  expect(actual).toBe(expected)

  actual = convertSnakeToCamelCase("thIs_is_a_test")

  expect(actual).toBe(expected)

  actual = convertSnakeToCamelCase("this_iS_A_test")

  expect(actual).toBe(expected)

  actual = convertSnakeToCamelCase("This_is_a_test")

  expect(actual).toBe(expected)

  actual = convertSnakeToCamelCase("THIS_IS_A_TEST")

  expect(actual).toBe(expected)
})

it("convertCamelToSnakeCase", () => {
  let actual = convertCamelToSnakeCase("thisIsATest")
  let expected = "this_is_a_test"

  expect(actual).toBe(expected)

  actual = convertCamelToSnakeCase("someOtherCamelCase")
  expected = "some_other_camel_case"
  expect(actual).toBe(expected)

  actual = convertCamelToSnakeCase("testWithNumber5")
  expected = "test_with_number_5"
  expect(actual).toBe(expected)
})

describe("convertKeyCasing", () => {
  it("should convert a string to snake case", () => {
    const input = "thisIsAString"
    const expected = "this_is_a_string"
    const actual = convertKeyCasing(input, "toSnakeCase")

    expect(actual).toEqual(expected)
  })

  it("should convert a string to camel case", () => {
    const input = "this_is_a_string"
    const expected = "thisIsAString"
    const actual = convertKeyCasing(input, "toCamelCase")

    expect(actual).toEqual(expected)
  })

  it("should convert an object's keys to snake case", () => {
    const input = { firstName: "Test", lastName: "User" }
    const expected = { first_name: "Test", last_name: "User" }
    const actual = convertKeyCasing(input, "toSnakeCase")

    expect(actual).toEqual(expected)
  })

  it("should convert an object's keys to camel case", () => {
    const input = { first_name: "Test", last_name: "User" }
    const expected = { firstName: "Test", lastName: "User" }
    const actual = convertKeyCasing(input, "toCamelCase")

    expect(actual).toEqual(expected)
  })

  it("should convert an array of objects' keys to snake case", () => {
    const input = [
      { firstName: "Test", lastName: "User" },
      { firstName: "Test", lastName: "User" },
    ]
    const expected = [
      { first_name: "Test", last_name: "User" },
      { first_name: "Test", last_name: "User" },
    ]
    const actual = convertKeyCasing(input, "toSnakeCase")

    expect(actual).toEqual(expected)
  })

  it("should convert an array of objects' keys to camel case", () => {
    const input = [
      { first_name: "Test", last_name: "User" },
      { first_name: "Test", last_name: "User" },
    ]
    const expected = [
      { firstName: "Test", lastName: "User" },
      { firstName: "Test", lastName: "User" },
    ]
    const actual = convertKeyCasing(input, "toCamelCase")

    expect(actual).toEqual(expected)
  })
})

it("truncateText", () => {
  let actual = truncateText("Hello", 3)
  let expected = "..."

  expect(actual).toBe(expected)

  actual = truncateText("Hello", 4)
  expected = "H..."

  expect(actual).toBe(expected)

  actual = truncateText("Hello", 5)
  expected = "Hello"

  expect(actual).toBe(expected)

  expect(actual).toBe(expected)

  actual = truncateText("Hello", 20)
  expected = "Hello"

  expect(actual).toBe(expected)

  actual = truncateText("Hello", 0)
  expected = "..."

  expect(actual).toBe(expected)

  actual = truncateText("", 5)
  expected = ""

  expect(actual).toBe(expected)
})

it("fileNameFromPath", () => {
  const actual = fileNameFromPath("/path/to/file.html")
  const expected = "file.html"

  expect(actual).toBe(expected)
})

it("formatPosition", () => {
  let actual = formatPosition(1)
  let expected = "1st"

  expect(actual).toBe(expected)

  actual = formatPosition(2)
  expected = "2nd"

  expect(actual).toBe(expected)

  actual = formatPosition(3)
  expected = "3rd"

  expect(actual).toBe(expected)

  actual = formatPosition(4)
  expected = "4th"

  expect(actual).toBe(expected)
})

it("formatPosition - uses the last digit beyond the first ten positions", () => {
  expect(formatPosition(21)).toBe("21st")
  expect(formatPosition(22)).toBe("22nd")
  expect(formatPosition(23)).toBe("23rd")
  expect(formatPosition(24)).toBe("24th")
  expect(formatPosition(101)).toBe("101st")
  expect(formatPosition(1002)).toBe("1002nd")
})

it("formatPosition - uses 'th' for the teens", () => {
  expect(formatPosition(11)).toBe("11th")
  expect(formatPosition(12)).toBe("12th")
  expect(formatPosition(13)).toBe("13th")
  expect(formatPosition(111)).toBe("111th")
  expect(formatPosition(112)).toBe("112th")
  expect(formatPosition(113)).toBe("113th")
})

it("formatPosition - uses 'th' for zero and round numbers", () => {
  expect(formatPosition(0)).toBe("0th")
  expect(formatPosition(10)).toBe("10th")
  expect(formatPosition(100)).toBe("100th")
})

describe("pluralizeOnCondition", () => {
  it("pluralizeOnCondition - should return unaltered word if condition is false", () => {
    expect(pluralizeOnCondition("thing", false)).toBe("thing")
  })

  it("pluralizeOnCondition - should add 's' for default pluralization", () => {
    expect(pluralizeOnCondition("thing", true)).toBe("things")
    expect(pluralizeOnCondition("book", true)).toBe("books")
    expect(pluralizeOnCondition("car", true)).toBe("cars")
  })

  it("pluralizeOnCondition - should handle words ending with 'y' (changes to 'ies')", () => {
    expect(pluralizeOnCondition("library", true)).toBe("libraries")
    expect(pluralizeOnCondition("party", true)).toBe("parties")
    expect(pluralizeOnCondition("baby", true)).toBe("babies")
  })

  it("pluralizeOnCondition - should handle words ending with 's', 'sh', or 'ch' (adds 'es')", () => {
    expect(pluralizeOnCondition("class", true)).toBe("classes")
    expect(pluralizeOnCondition("brush", true)).toBe("brushes")
    expect(pluralizeOnCondition("watch", true)).toBe("watches")
    expect(pluralizeOnCondition("box", true)).toBe("boxes")
    expect(pluralizeOnCondition("bus", true)).toBe("buses")
  })
})

it("replaceUnderscoreWithSpaces - should replace underscores with spaces", () => {
  expect(replaceUnderscoreWithSpaces("some_random_string")).toBe("some random string")
  expect(replaceUnderscoreWithSpaces(" some_random_string ")).toBe("some random string")
  expect(replaceUnderscoreWithSpaces(" some_random_ string ")).toBe("some random  string")
})

it("replaceSpacesWithUnderscore - should replace spaces with underscore", () => {
  expect(replaceSpacesWithUnderscore("some random string")).toBe("some_random_string")
  expect(replaceSpacesWithUnderscore(" some random string ")).toBe("some_random_string")
  expect(replaceSpacesWithUnderscore("some random  string ")).toBe("some_random__string")
  expect(replaceSpacesWithUnderscore(undefined)).toBe("")
})

it("handleNullDisplay", () => {
  // For non-null values, the function should return the value
  let actual = handleNullDisplay("Hello")
  let expected = "Hello"

  expect(actual).toBe(expected)

  // For null values without a default passed, the function should return "N/A"
  actual = handleNullDisplay(null)
  expected = "N/A"

  expect(actual).toBe(expected)

  // For undefine values without a default passed, the function should return "N/A"
  actual = handleNullDisplay(undefined)
  expected = "N/A"

  expect(actual).toBe(expected)

  // For null values with a default passed, the function should return the default
  actual = handleNullDisplay(null, "None")
  expected = "None"

  expect(actual).toBe(expected)

  // For undefined values with a default passed, the function should return the default
  actual = handleNullDisplay(undefined, "None")
  expected = "None"

  expect(actual).toBe(expected)
})

describe("capitalizeText", () => {
  it("should return empty string if empty string is passed", () => {
    expect(capitalizeText("")).toBe("")
  })

  it("should capitalize string correctly", () => {
    expect(capitalizeText("t")).toBe("T")
    expect(capitalizeText("T")).toBe("T")
    expect(capitalizeText("testing")).toBe("Testing")
    expect(capitalizeText("testing here")).toBe("Testing here")
    expect(capitalizeText("Testing here")).toBe("Testing here")
  })
})

describe("enforceCharacterLimit", () => {
  it("enforceCharacterLimit - should return the string if it is less than the limit", () => {
    const string = "Hello World"
    expect(
      enforceCharacterLimit({
        text: string,
        characterLimit: 100,
        onCharacterLimit: () => {},
      }),
    ).toBe(string)
  })

  it("enforceCharacterLimit - should return the string if it is equal to the limit", () => {
    const string = "Hello World"
    expect(
      enforceCharacterLimit({
        text: string,
        characterLimit: 11,
        onCharacterLimit: () => {},
      }),
    ).toBe(string)
  })

  it("enforceCharacterLimit - should call onCharacterLimit if the string is greater than the limit", () => {
    const string = "Hello World"
    const onCharacterLimit = jest.fn()
    expect(
      enforceCharacterLimit({
        text: string,
        characterLimit: 5,
        onCharacterLimit,
      }),
    ).toBe("Hello")
    expect(onCharacterLimit).toHaveBeenCalled()
  })

  it("enforceCharacterLimit - should return a string with the length of the limit if the string is greater than the limit", () => {
    const string = "Hello World"
    expect(
      enforceCharacterLimit({
        text: string,
        characterLimit: 5,
        onCharacterLimit: () => {},
      }),
    ).toBe("Hello")
  })
})

describe("isValidEmail", () => {
  it("isValidEmail - should return true for a .com email domain", () => {
    expect(isValidEmail("kofi@gmail.com")).toBe(true)
  })

  it("isValidEmail - should return true for a .in email domain", () => {
    expect(isValidEmail("kofi@gmail.in")).toBe(true)
  })

  it("isValidEmail - should return true for a .co email domain", () => {
    expect(isValidEmail("kofi@akadenia.co")).toBe(true)
  })

  it("isValidEmail - should return true for a .edu email domain", () => {
    expect(isValidEmail("kofi@umw.edu")).toBe(true)
  })

  it("isValidEmail - should return true for a .org email domain", () => {
    expect(isValidEmail("kofi@who.org")).toBe(true)
  })

  it("isValidEmail - should return false for a missing email domain name", () => {
    expect(isValidEmail("kofi@.org")).toBe(false)
  })

  it("isValidEmail - should return false for a missing email domain name and @ symbol", () => {
    expect(isValidEmail("kofi.org")).toBe(false)
  })

  it("isValidEmail - should return false for a missing email domain", () => {
    expect(isValidEmail("kofi")).toBe(false)
  })

  it("isValidEmail - should return false for empty string value", () => {
    expect(isValidEmail("")).toBe(false)
  })

  // Basic valid email formats
  it("should return true for basic valid email formats", () => {
    expect(isValidEmail("simple@example.com")).toBe(true)
    expect(isValidEmail("very.common@example.com")).toBe(true)
    expect(isValidEmail("disposable.style.email+symbol@example.com")).toBe(true)
    expect(isValidEmail("other.email-with-hyphen@example.com")).toBe(true)
    expect(isValidEmail("fully-qualified-domain@example.com")).toBe(true)
    expect(isValidEmail("user.name+tag+sorting@example.com")).toBe(true)
    expect(isValidEmail("x@example.com")).toBe(true)
    expect(isValidEmail("example-indeed@strange-example.com")).toBe(true)
  })

  // Valid email formats with different TLDs
  it("should return true for valid emails with different TLDs", () => {
    expect(isValidEmail("example@example.com")).toBe(true)
    expect(isValidEmail("example@example.co.uk")).toBe(true)
    expect(isValidEmail("example@example.io")).toBe(true)
    expect(isValidEmail("example@example.travel")).toBe(true)
    expect(isValidEmail("example@example.museum")).toBe(true)
    expect(isValidEmail("example@example.solutions")).toBe(true)
  })

  // Valid email formats with numbers
  it("should return true for valid emails containing numbers", () => {
    expect(isValidEmail("user123@example.com")).toBe(true)
    expect(isValidEmail("123user@example.com")).toBe(true)
    expect(isValidEmail("user123user@example123.com")).toBe(true)
    expect(isValidEmail("user.123.user@example.com")).toBe(true)
  })

  // Valid email formats with special characters
  it("should return true for valid emails with allowed special characters", () => {
    expect(isValidEmail("user._.-+@example.com")).toBe(true)
    expect(isValidEmail("user+label@example.com")).toBe(true)
    expect(isValidEmail("user._.-@example.com")).toBe(true)
  })

  // Invalid email formats
  it("should return false for invalid email formats", () => {
    expect(isValidEmail("plainaddress")).toBe(false)
    expect(isValidEmail("@example.com")).toBe(false)
    expect(isValidEmail("email@example")).toBe(false)
    expect(isValidEmail("email@.com")).toBe(false)
    expect(isValidEmail("email@example..com")).toBe(false)
    expect(isValidEmail("email@example.c")).toBe(false)
    expect(isValidEmail("email@-example.com")).toBe(false)
    expect(isValidEmail("email@example-.com")).toBe(false)
    expect(isValidEmail(".email@example.com")).toBe(false)
    expect(isValidEmail("email.@example.com")).toBe(false)
    expect(isValidEmail("email..email@example.com")).toBe(false)
  })

  it("isValidEmail - should return false for undefined value", () => {
    // the function parameter takes only String
    //  but we want to test for undefined values
    expect(isValidEmail(undefined as unknown as string)).toBe(false)
  })

  it("isValidEmail - should return false for null value", () => {
    // the function parameter takes only String
    //  but we want to test for null values
    expect(isValidEmail(null as unknown as string)).toBe(false)
  })
})

it("convertCamelToKebabCase", () => {
  let actual = convertCamelToKebabCase("thisIsATest")
  let expected = "this-is-a-test"

  expect(actual).toBe(expected)

  actual = convertCamelToKebabCase("someOtherCamelCase")
  expected = "some-other-camel-case"
  expect(actual).toBe(expected)

  actual = convertCamelToKebabCase("testWithNumber5")
  expected = "test-with-number5"
  expect(actual).toBe(expected)
})

it("convertKebabToCamelCase", () => {
  let actual = convertKebabToCamelCase("this-is-a-test")
  let expected = "ThisIsATest"

  expect(actual).toBe(expected)

  actual = convertKebabToCamelCase("some-other-camel-case")
  expected = "SomeOtherCamelCase"
  expect(actual).toBe(expected)

  actual = convertKebabToCamelCase("test-with-number5")
  expected = "TestWithNumber5"
  expect(actual).toBe(expected)
})

it("convertCamelCaseToReadableText", () => {
  let actual = convertCamelCaseToReadableText("XMLHttpRequest")
  let expected = "XML Http Request"
  expect(actual).toBe(expected)

  actual = convertCamelCaseToReadableText("getURLForID")
  expected = "Get URL For ID"
  expect(actual).toBe(expected)

  actual = convertCamelCaseToReadableText("userName")
  expected = "User Name"
  expect(actual).toBe(expected)

  // Edge case: single word
  actual = convertCamelCaseToReadableText("name")
  expected = "Name"
  expect(actual).toBe(expected)

  // Edge case: empty string
  actual = convertCamelCaseToReadableText("")
  expected = ""
  expect(actual).toBe(expected)

  // Edge case: numbers mixed with letters
  actual = convertCamelCaseToReadableText("user123Name")
  expected = "User123 Name"
  expect(actual).toBe(expected)

  // Edge case: already starts with capital
  actual = convertCamelCaseToReadableText("FirstName")
  expected = "First Name"
  expect(actual).toBe(expected)
})

it("isAcronym", () => {
  let actual = isAcronym("NASA")
  let expected = true

  expect(actual).toBe(expected)

  actual = isAcronym("AI")
  expected = true
  expect(actual).toBe(expected)

  actual = isAcronym("FAQs")
  expected = false
  expect(actual).toBe(expected)

  actual = isAcronym("faqs")
  expected = false
  expect(actual).toBe(expected)
})

it("acronymToKebabCase", () => {
  let actual = acronymToKebabCase("AI")
  let expected = "a-i"

  expect(actual).toBe(expected)

  actual = acronymToKebabCase("FAQ")
  expected = "f-a-q"
  expect(actual).toBe(expected)

  let errorActual = () => acronymToKebabCase("faq")
  expected = "The text passed: faq is not an acronym."
  expect(errorActual).toThrow(expected)
})

it("generateIdFromWord", () => {
  let actual = generateIDFromWord("Public Safety")
  let expected = "public-safety"

  expect(actual).toBe(expected)

  actual = generateIDFromWord("AI")
  expected = "ai"
  expect(actual).toBe(expected)

  actual = generateIDFromWord("FinTech")
  expected = "fintech"
  expect(actual).toBe(expected)
})

it("generateWordFromId", () => {
  let actual = generateWordFromId("public-safety")
  let expected = "Public Safety"

  expect(actual).toBe(expected)

  actual = generateWordFromId("ai", { ai: "AI" })
  expected = "AI"
  expect(actual).toBe(expected)

  actual = generateWordFromId("fintech", { fintech: "FinTech" })
  expected = "FinTech"
  expect(actual).toBe(expected)
})

it("generateSlugFromWords", () => {
  let actual = generateSlugFromWordsWithID("qdsad123asd12dasd", "Hello world post by user")
  let expected = "hello-world-post-by-user-qdsad123asd12dasd"

  expect(actual).toBe(expected)

  actual = generateSlugFromWordsWithID("qdsad123asd12dasd")
  expected = "qdsad123asd12dasd"
  expect(actual).toBe(expected)

  actual = generateSlugFromWordsWithID("qdsad123asd12dasd", "Hello world post by user <$>")
  expected = "hello-world-post-by-user-%3C%24%3E-qdsad123asd12dasd"

  expect(actual).toBe(expected)
})

it("extractIDfromSlug", () => {
  let actual = extractIDfromSlug("hello-world-post-by-mo-qdsad123asd12dasd")
  let expected = "qdsad123asd12dasd"

  expect(actual).toBe(expected)

  actual = extractIDfromSlug("qdsad123asd12dasd")
  expected = "qdsad123asd12dasd"
  expect(actual).toBe(expected)

  let errorActual = () => extractIDfromSlug("")
  expected = "slug cannot be empty, null or undefined string"
  expect(errorActual).toThrow(expected)

  errorActual = () => extractIDfromSlug(undefined as unknown as string)
  expected = "slug cannot be empty, null or undefined string"
  expect(errorActual).toThrow(expected)

  errorActual = () => extractIDfromSlug(null as unknown as string)
  expected = "slug cannot be empty, null or undefined string"
  expect(errorActual).toThrow(expected)
})

it("abbreviateNumber", () => {
  let actual = abbreviateNumber(undefined)
  expect(actual).toBeNull()

  actual = abbreviateNumber(null)
  expect(actual).toBeNull()

  actual = abbreviateNumber(298)
  let expected = "298"
  expect(actual).toBe(expected)

  actual = abbreviateNumber(2980)
  expected = "2.98K"
  expect(actual).toBe(expected)

  actual = abbreviateNumber(29800)
  expected = "29.80K"
  expect(actual).toBe(expected)

  actual = abbreviateNumber(123456789)
  expected = "123.46M"
  expect(actual).toBe(expected)

  actual = abbreviateNumber(1234567890)
  expected = "1.23B"
  expect(actual).toBe(expected)
})

it("abbreviateNumber - moves to the next unit when rounding reaches 1000", () => {
  expect(abbreviateNumber(999994)).toBe("999.99K")
  expect(abbreviateNumber(999995)).toBe("1M")
  expect(abbreviateNumber(999999)).toBe("1M")
  expect(abbreviateNumber(999999999)).toBe("1B")
  expect(abbreviateNumber(-999999)).toBe("-1M")
  expect(abbreviateNumber(1000000)).toBe("1M")
})

it("abbreviateNumber - keeps the largest unit when rounding reaches 1000 billions", () => {
  expect(abbreviateNumber(999999999999)).toBe("1000B")
})

describe("sanitizeLogMessage", () => {
  it("preserves normal printable text", () => {
    expect(sanitizeLogMessage("Hello World")).toBe("Hello World")
  })

  it("replaces newlines and tabs with spaces", () => {
    expect(sanitizeLogMessage("Line1\nLine2\tEnd")).toBe("Line1 Line2 End")
    expect(sanitizeLogMessage("Line1\r\nLine2")).toBe("Line1  Line2")
  })

  it("removes non-printable control characters and DEL and C1 range", () => {
    const msg = "A" + String.fromCharCode(1) + "B" + String.fromCharCode(127) + "C" + String.fromCharCode(129) + "D"
    expect(sanitizeLogMessage(msg)).toBe("ABCD")
  })

  it("preserves unicode characters and emoji", () => {
    expect(sanitizeLogMessage("café 😊")).toBe("café 😊")
  })
})
