const progressLabel = document.getElementById("progressLabel");

const dashboardTaskList = document.getElementById("dashboardTaskList");

const emptyDashboardMessage = document.getElementById("emptyDashboardMessage");

const motivationTitle = document.getElementById("motivationTitle");

const motivationText = document.getElementById("motivationText");

const viewGoalsButton = document.getElementById("viewGoalsButton");

const viewAllGoalsButton = document.getElementById("viewAllGoalsButton");

// MODULE 4: SEARCH AND FILTER ELEMENTS

const searchGoals = document.getElementById("searchGoals");

const filterCategory = document.getElementById("filterCategory");

const filterPriority = document.getElementById("filterPriority");

const filterStatus = document.getElementById("filterStatus");

const clearFiltersButton = document.getElementById("clearFiltersButton");

const filterEmptyMessage = document.getElementById("filterEmptyMessage");

// MODULE 5: ANALYTICS ELEMENTS

const analyticsTotal = document.getElementById("analyticsTotal");

const analyticsCompleted = document.getElementById("analyticsCompleted");

const analyticsPending = document.getElementById("analyticsPending");

const analyticsRate = document.getElementById("analyticsRate");

const weeklyChart = document.getElementById("weeklyChart");

const weeklySummary = document.getElementById("weeklySummary");

const currentMonthLabel = document.getElementById("currentMonthLabel");

const monthlyCreated = document.getElementById("monthlyCreated");

const monthlyCompleted = document.getElementById("monthlyCompleted");

const analyticsInsightTitle = document.getElementById("analyticsInsightTitle");

const analyticsInsightText = document.getElementById("analyticsInsightText");

// Module 3: Goal form elements

const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const deadlineInput = document.getElementById("deadlineInput");

const submitTaskButton = document.getElementById("submitTaskButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const goalFormTitle = document.getElementById("goalFormTitle");

// Stores the index of the goal being edited.
// null means we are adding a new goal.

let editingIndex = null;

// 1. SELECT HTML ELEMENTS

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const message = document.getElementById("message");


// Dashboard elements

const totalGoals = document.getElementById("totalGoals");
const completedGoals = document.getElementById("completedGoals");
const remainingGoals = document.getElementById("remainingGoals");
const progressPercentage = document.getElementById("progressPercentage");

const overviewCount = document.getElementById("overviewCount");
const progressBar = document.getElementById("progressBar");
const progressMessage = document.getElementById("progressMessage");


// 2. STORE TASKS

let tasks = [];


// 3. NAVIGATION

const navigationButtons = document.querySelectorAll(".nav-link");

const pages = document.querySelectorAll(".page-section");

navigationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the page name
        const pageName = button.dataset.page;

        // Remove active class from all buttons
        navigationButtons.forEach(function(navButton) {
            navButton.classList.remove("active");
        });

        // Remove active class from all pages
        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Show selected page
        document.getElementById(pageName).classList.add("active");

    });

});
function openGoalsPage() {

    document.querySelector('[data-page="goals"]').click();

}

viewGoalsButton.addEventListener("click", openGoalsPage);

viewAllGoalsButton.addEventListener("click", openGoalsPage);

// 4. ADD NEW TASK


// ADD OR UPDATE A GOAL

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        message.textContent = "Please enter a goal name.";
        return;
    }

    
const goalDetails = {
    name: taskName,
    category: categoryInput.value,
    priority: priorityInput.value,
    deadline: deadlineInput.value,
    completed: false,

    createdAt: new Date().toISOString(),
    completedAt: null
};


    // If editing an existing goal
    
if (editingIndex !== null) {

    const existingGoal = tasks[editingIndex];

    goalDetails.completed = existingGoal.completed;

    goalDetails.createdAt = existingGoal.createdAt;

    goalDetails.completedAt = existingGoal.completedAt;

    tasks[editingIndex] = goalDetails;


        message.textContent = "Goal updated successfully.";

    } else {

        // If creating a new goal
        tasks.push(goalDetails);

        message.textContent = "Goal added successfully.";

    }

    // Reset the form
    taskForm.reset();

    editingIndex = null;

    submitTaskButton.textContent = "Add Goal";
    cancelEditButton.hidden = true;
    goalFormTitle.textContent = "Create a New Goal";

    // Refresh the goal list and dashboard
    displayTasks();

});



// 5. DISPLAY TASKS


// DISPLAY ALL GOALS

// DISPLAY AND FILTER ALL GOALS

function displayTasks() {

    taskList.innerHTML = "";

    const searchTerm = searchGoals.value.trim().toLowerCase();

    const selectedCategory = filterCategory.value;

    const selectedPriority = filterPriority.value;

    const selectedStatus = filterStatus.value;

    let visibleGoals = 0;

    // Show a message if no goals exist
    if (tasks.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.textContent =
            "No goals added yet. Create your first goal!";

        taskList.appendChild(emptyItem);

    }

    tasks.forEach(function (task, index) {

        // SEARCH FILTER
        const matchesSearch = task.name
            .toLowerCase()
            .includes(searchTerm);

        // CATEGORY FILTER
        const matchesCategory =
            selectedCategory === "All" ||
            (task.category || "Other") === selectedCategory;

        // PRIORITY FILTER
        const matchesPriority =
            selectedPriority === "All" ||
            (task.priority || "Medium") === selectedPriority;

        // STATUS FILTER
        const matchesStatus =
            selectedStatus === "All" ||
            (selectedStatus === "Completed" && task.completed) ||
            (selectedStatus === "Pending" && !task.completed);

        // Display only matching goals
        if (
            !matchesSearch ||
            !matchesCategory ||
            !matchesPriority ||
            !matchesStatus
        ) {
            return;
        }

        visibleGoals++;

        // MAIN GOAL CONTAINER
        const listItem = document.createElement("li");

        listItem.className = "goal-item";

        if (task.completed) {
            listItem.classList.add("completed");
        }

        // GOAL DETAILS
        const details = document.createElement("div");

        details.className = "goal-details";

        // GOAL NAME
        const name = document.createElement("p");

        name.className = "goal-name";

        name.textContent = task.name;

        details.appendChild(name);

        // CATEGORY AND PRIORITY
        const meta = document.createElement("div");

        meta.className = "goal-meta";

        const category = document.createElement("span");

        category.className = "goal-tag";

        category.textContent = task.category || "Other";

        const priority = document.createElement("span");

        priority.className = "goal-tag";

        priority.classList.add(
            "priority-" + (task.priority || "Medium").toLowerCase()
        );

        priority.textContent =
            (task.priority || "Medium") + " Priority";

        meta.appendChild(category);

        meta.appendChild(priority);

        details.appendChild(meta);

        // DEADLINE
        if (task.deadline) {

            const deadline = document.createElement("p");

            deadline.className = "goal-deadline";

            const dateParts = task.deadline.split("-");

            const formattedDate = new Date(
                Number(dateParts[0]),
                Number(dateParts[1]) - 1,
                Number(dateParts[2])
            ).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });

            deadline.textContent = "Deadline: " + formattedDate;

            details.appendChild(deadline);

        }

        // ACTION BUTTONS
        const actions = document.createElement("div");

        actions.className = "goal-actions";

        // COMPLETE BUTTON
        const completeButton = document.createElement("button");

        completeButton.className = "complete-btn";

        completeButton.textContent =
            task.completed ? "Undo" : "Done";

        
completeButton.addEventListener("click", function () {

    task.completed = !task.completed;

    if (task.completed) {

        task.completedAt = new Date().toISOString();

    } else {

        task.completedAt = null;

    }

    displayTasks();

});


        // EDIT BUTTON
        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function () {

            editGoal(index);

        });

        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            deleteGoal(index);

        });

        actions.appendChild(completeButton);

        actions.appendChild(editButton);

        actions.appendChild(deleteButton);

        listItem.appendChild(details);

        listItem.appendChild(actions);

        taskList.appendChild(listItem);

    });

    // UPDATE FILTER RESULTS MESSAGE
    filterEmptyMessage.hidden =
        tasks.length === 0 || visibleGoals > 0;

    // UPDATE GOAL COUNT
    if (visibleGoals === tasks.length) {

        taskCount.textContent =
            tasks.length + (tasks.length === 1 ? " goal" : " goals");

    } else {

        taskCount.textContent =
            visibleGoals + " of " + tasks.length + " goals";

    }

    // UPDATE DASHBOARD
    updateDashboard();

    displayDashboardTasks();

    renderAnalytics();

}

// SEARCH GOALS WHEN TYPING

searchGoals.addEventListener("input", function () {

    displayTasks();

});


// FILTER BY CATEGORY

filterCategory.addEventListener("change", function () {

    displayTasks();

});


// FILTER BY PRIORITY

filterPriority.addEventListener("change", function () {

    displayTasks();

});


// FILTER BY COMPLETION STATUS

filterStatus.addEventListener("change", function () {

    displayTasks();

});


// CLEAR ALL FILTERS

clearFiltersButton.addEventListener("click", function () {

    searchGoals.value = "";

    filterCategory.value = "All";

    filterPriority.value = "All";

    filterStatus.value = "All";

    displayTasks();

});


// EDIT AN EXISTING GOAL

function editGoal(index) {

    const task = tasks[index];

    taskInput.value = task.name;

    categoryInput.value = task.category;

    priorityInput.value = task.priority;

    deadlineInput.value = task.deadline || "";

    editingIndex = index;

    submitTaskButton.textContent = "Update Goal";

    cancelEditButton.hidden = false;

    goalFormTitle.textContent = "Edit Your Goal";

    message.textContent = "You are editing: " + task.name;

    // Move the page to the goal form
    taskForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

// EDIT AN EXISTING GOAL

function editGoal(index) {

    const task = tasks[index];

    taskInput.value = task.name;

    categoryInput.value = task.category;

    priorityInput.value = task.priority;

    deadlineInput.value = task.deadline || "";

    editingIndex = index;

    submitTaskButton.textContent = "Update Goal";

    cancelEditButton.hidden = false;

    goalFormTitle.textContent = "Edit Your Goal";

    message.textContent = "You are editing: " + task.name;

    // Move the page to the goal form
    taskForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

// DELETE A GOAL

function deleteGoal(index) {

    const confirmed = confirm(
        "Are you sure you want to delete this goal?"
    );

    if (!confirmed) {
        return;
    }

    tasks.splice(index, 1);

    // If the deleted goal was being edited, reset the form
    if (editingIndex === index) {

        resetGoalForm();

    } else if (editingIndex !== null && editingIndex > index) {

        editingIndex--;

    }

    message.textContent = "Goal deleted successfully.";

    displayTasks();

}

// =================================
// MODULE 5 - ANALYTICS CALCULATIONS
// =================================

function renderAnalytics() {

    const now = new Date();

    // OVERALL STATISTICS
    console.log("Current goals:", tasks);
    console.log("Total goals:", tasks.length);

    const total = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    const rate = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    analyticsTotal.textContent = total;

    analyticsCompleted.textContent = completed;

    analyticsPending.textContent = pending;

    analyticsRate.textContent = rate + "%";


    // MONTHLY STATISTICS

    const currentYear = now.getFullYear();

    const currentMonth = now.getMonth();

    currentMonthLabel.textContent = now.toLocaleDateString(
        "en-IN",
        {
            month: "long",
            year: "numeric"
        }
    );

    const createdThisMonth = tasks.filter(function (task) {

        if (!task.createdAt) {
            return false;
        }

        const createdDate = new Date(task.createdAt);

        return (
            createdDate.getFullYear() === currentYear &&
            createdDate.getMonth() === currentMonth
        );

    }).length;


    const completedThisMonth = tasks.filter(function (task) {

        if (!task.completedAt) {
            return false;
        }

        const completedDate = new Date(task.completedAt);

        return (
            completedDate.getFullYear() === currentYear &&
            completedDate.getMonth() === currentMonth
        );

    }).length;


    monthlyCreated.textContent = createdThisMonth;

    monthlyCompleted.textContent = completedThisMonth;


    // WEEKLY PROGRESS - LAST SEVEN DAYS

    weeklyChart.innerHTML = "";

    const dailyCounts = [];

    for (let i = 6; i >= 0; i--) {

        const day = new Date();

        day.setHours(0, 0, 0, 0);

        day.setDate(day.getDate() - i);

        const nextDay = new Date(day);

        nextDay.setDate(nextDay.getDate() + 1);

        const count = tasks.filter(function (task) {

            if (!task.completedAt) {
                return false;
            }

            const completedDate = new Date(task.completedAt);

            return (
                completedDate >= day &&
                completedDate < nextDay
            );

        }).length;

        dailyCounts.push({
            date: day,
            count: count
        });

    }


    // FIND THE HIGHEST DAILY VALUE

    const highestCount = Math.max(
        ...dailyCounts.map(function (day) {
            return day.count;
        }),
        1
    );


    // CREATE THE SEVEN CHART BARS

    dailyCounts.forEach(function (dayData) {

        const dayColumn = document.createElement("div");

        dayColumn.className = "chart-day";

        const today = new Date();

        const isToday =
            dayData.date.getFullYear() === today.getFullYear() &&
            dayData.date.getMonth() === today.getMonth() &&
            dayData.date.getDate() === today.getDate();

        if (isToday) {
            dayColumn.classList.add("today");
        }


        // NUMBER ABOVE BAR

        const value = document.createElement("span");

        value.className = "chart-value";

        value.textContent = dayData.count;


        // BAR CONTAINER

        const barArea = document.createElement("div");

        barArea.className = "chart-bar-area";


        // BAR

        const bar = document.createElement("div");

        bar.className = "chart-bar";

        const barHeight =
            (dayData.count / highestCount) * 125;

        bar.style.height = Math.max(barHeight, 4) + "px";


        // DAY LABEL

        const label = document.createElement("span");

        label.className = "chart-label";

        label.textContent = dayData.date.toLocaleDateString(
            "en-IN",
            {
                weekday: "short"
            }
        );


        barArea.appendChild(bar);

        dayColumn.appendChild(value);

        dayColumn.appendChild(barArea);

        dayColumn.appendChild(label);

        weeklyChart.appendChild(dayColumn);

    });


    // WEEKLY SUMMARY

    const weeklyTotal = dailyCounts.reduce(
        function (sum, day) {
            return sum + day.count;
        },
        0
    );

    weeklySummary.textContent =
        weeklyTotal === 0
            ? "No goals completed in the last seven days. Start with one small achievement!"
            : "You completed " + weeklyTotal +
              (weeklyTotal === 1
                  ? " goal in the last seven days."
                  : " goals in the last seven days.");


    // PRODUCTIVITY INSIGHT

    if (total === 0) {

        analyticsInsightTitle.textContent =
            "Your productivity journey starts here.";

        analyticsInsightText.textContent =
            "Create your first goal and begin tracking your progress.";

    } else if (rate === 100) {

        analyticsInsightTitle.textContent =
            "Amazing! All your goals are complete.";

        analyticsInsightText.textContent =
            "You've completed every goal currently on your list. Keep setting new challenges.";

    } else if (rate >= 50) {

        analyticsInsightTitle.textContent =
            "You're making great progress!";

        analyticsInsightText.textContent =
            "You've completed " + rate +
            "% of your goals. Keep going and finish the remaining ones.";

    } else {

        analyticsInsightTitle.textContent =
            "Every small step matters.";

        analyticsInsightText.textContent =
            "You have " + pending +
            " goals remaining. Focus on one goal at a time.";

    }

}


// RESET THE GOAL FORM

function resetGoalForm() {

    taskForm.reset();

    editingIndex = null;

    submitTaskButton.textContent = "Add Goal";

    cancelEditButton.hidden = true;

    goalFormTitle.textContent = "Create a New Goal";

    message.textContent = "";

}


// CANCEL EDITING

cancelEditButton.addEventListener("click", function () {

    resetGoalForm();

});


// DISPLAY GOALS ON DASHBOARD

function displayDashboardTasks() {

    // Clear old dashboard goals
    dashboardTaskList.innerHTML = "";

    // Show empty message if there are no goals
    emptyDashboardMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    // Show only the latest five goals
    const recentTasks = tasks.slice(0, 5);

    recentTasks.forEach(function(task) {

        // Create goal row
        const listItem = document.createElement("li");

        listItem.className = "dashboard-task";

        if (task.completed) {
            listItem.classList.add("completed");
        }

        // Create status icon
        const icon = document.createElement("span");

        icon.className = "dashboard-task-icon";

        icon.textContent = task.completed ? "✓" : "○";

        // Create task name
        const taskName = document.createElement("span");

        taskName.className = "dashboard-task-text";

        taskName.textContent = task.name;

        // Add elements
        listItem.appendChild(icon);

        listItem.appendChild(taskName);

        dashboardTaskList.appendChild(listItem);

    });

}


// 6. UPDATE DASHBOARD

// UPDATE DASHBOARD STATISTICS

function updateDashboard() {

    // Calculate task statistics
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const remaining = total - completed;

    // Calculate completion percentage
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);


    // Update summary cards
    totalGoals.textContent = total;

    completedGoals.textContent = completed;

    remainingGoals.textContent = remaining;

    progressPercentage.textContent = percentage + "%";


    // Update progress bar
    taskCount.textContent =
        `${completed} of ${total} completed`;

    overviewCount.textContent =
        `${completed} of ${total} completed`;

    progressBar.style.width = percentage + "%";

    progressLabel.textContent = percentage + "%";


    // Update progress message
    if (total === 0) {

        progressMessage.textContent =
            "Start with your first goal today.";

    } else if (percentage === 100) {

        progressMessage.textContent =
            "Amazing! You completed all your goals.";

    } else if (percentage >= 50) {

        progressMessage.textContent =
            "Great work! You are making good progress.";

    } else {

        progressMessage.textContent =
            "Keep going! Every small step matters.";

    }


    // Update motivational message
    if (total === 0) {

        motivationTitle.textContent =
            "Every small step counts.";

        motivationText.textContent =
            "You don't need to finish everything today. Just start.";

    } else if (percentage === 100) {

        motivationTitle.textContent =
            "You did it! Amazing work.";

        motivationText.textContent =
            "You completed all your goals. Celebrate your progress.";

    } else if (percentage >= 50) {

        motivationTitle.textContent =
            "You're doing great!";

        motivationText.textContent =
            "You're already more than halfway there. Keep going.";

    } else {

        motivationTitle.textContent =
            "Your journey starts here.";

        motivationText.textContent =
            "One completed goal is better than no progress.";

    }
    


    // Update dashboard goal preview
    displayDashboardTasks();

}


// 7. INITIAL DISPLAY

displayTasks();
