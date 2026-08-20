// Singleton Pattern
// Real-life case study: Application Configuration

class AppConfig {

    constructor() {

        // Prevents creating multiple instances
        if (AppConfig.instance) {
            return AppConfig.instance;
        }

        // Application configuration
        this.appName = "My Application";
        this.language = "English";
        this.mode = "Development";
        this.version = "1.0.0";

        // Stores the only instance
        AppConfig.instance = this;
    }

    // Returns the only instance of the class
    static getInstance() {

        if (!AppConfig.instance) {
            AppConfig.instance = new AppConfig();
        }

        return AppConfig.instance;
    }

    // Displays the application configuration
    showConfig() {

        console.log("===== APPLICATION CONFIGURATION =====");
        console.log("Application: " + this.appName);
        console.log("Language: " + this.language);
        console.log("Mode: " + this.mode);
        console.log("Version: " + this.version);
        console.log("=====================================");
    }
}


// Create the first reference
const config1 = AppConfig.getInstance();

// Create the second reference
const config2 = AppConfig.getInstance();


// Display the initial configuration
console.log("Initial configuration:");
config1.showConfig();


// Change the mode using the first reference
config1.mode = "Production";


// Display the configuration using the second reference
console.log("\nConfiguration using config2:");
config2.showConfig();


// Verify that both references point to the same object
console.log("\nAre config1 and config2 the same object?");
console.log(config1 === config2);