# Sinatra with Tailwind CSS and DaisyUI

This is a simple Sinatra application that demonstrates the integration of Tailwind CSS and DaisyUI.

## Requirements

- Ruby (2.6 or newer recommended)
- Bundler
- Node.js and npm

## Setup

1. Clone this repository
2. Install Ruby dependencies:

```bash
bundle install
```

3. Install Node.js dependencies:

```bash
npm install
```

4. Build the CSS assets:

```bash
npm run build:css
```

## Running the Application

Start the server with:

```bash
rackup
```

Or simply:

```bash
bundle exec rackup
```

You can also run the application directly with:

```bash
ruby app.rb
```

For development, you can watch for CSS changes in a separate terminal:

```bash
npm run watch:css
```

The application will be available at http://localhost:9292

## Features

- Sinatra web framework
- Tailwind CSS 4.1.12 (installed as a package)
- Tailwind CSS CLI 4.1.12 for building CSS assets
- DaisyUI components (installed as a package)
- Responsive layout
- Example components

## Project Structure

- `app.rb` - Main Sinatra application
- `config.ru` - Rack configuration
- `views/` - ERB templates
  - `layout.erb` - Main layout template
  - `index.erb` - Home page template
- `assets/` - Source assets
  - `stylesheets/` - CSS files
  - `javascripts/` - JavaScript files
  - `images/` - Image files
- `public/` - Compiled static assets
- `package.json` - Node.js dependencies
- `tailwind.config.js` - Tailwind CSS configuration
