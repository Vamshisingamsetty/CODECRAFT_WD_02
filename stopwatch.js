 
        // Stopwatch variables
        let startTime;
        let elapsedTime = 0;
        let timerInterval;
        let isRunning = false;
        let lapCount = 0;

        // DOM elements
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        const millisecondsElement = document.getElementById('milliseconds');
        const startBtn = document.getElementById('startBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        const resetBtn = document.getElementById('resetBtn');
        const lapBtn = document.getElementById('lapBtn');
        const lapList = document.getElementById('lapList');
        const timeDisplay = document.getElementById('timeDisplay');

        // Format time to always show two digits
        function formatTime(time) {
            return time < 10 ? `0${time}` : time;
        }

        // Update the stopwatch display
        function updateDisplay() {
            const currentTime = Date.now();
            elapsedTime = currentTime - startTime;
            
            const milliseconds = Math.floor((elapsedTime % 1000) / 10);
            const seconds = Math.floor((elapsedTime / 1000) % 60);
            const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
            
            millisecondsElement.textContent = formatTime(milliseconds);
            secondsElement.textContent = formatTime(seconds);
            minutesElement.textContent = formatTime(minutes);
        }

        // Start the stopwatch
        function startStopwatch() {
            if (!isRunning) {
                startTime = Date.now() - elapsedTime;
                timerInterval = setInterval(updateDisplay, 10);
                isRunning = true;
                
                // Update button states
                startBtn.disabled = true;
                pauseBtn.disabled = false;
                resetBtn.disabled = false;
                lapBtn.disabled = false;
                
                // Add visual feedback
                startBtn.style.opacity = "0.6";
                pauseBtn.style.opacity = "1";
                resetBtn.style.opacity = "1";
                lapBtn.style.opacity = "1";
                
                // Add active class to time display
                timeDisplay.classList.add('active');
            }
        }

        // Pause the stopwatch
        function pauseStopwatch() {
            if (isRunning) {
                clearInterval(timerInterval);
                isRunning = false;
                
                // Update button states
                startBtn.disabled = false;
                pauseBtn.disabled = true;
                
                // Add visual feedback
                startBtn.style.opacity = "1";
                pauseBtn.style.opacity = "0.6";
                
                // Remove active class from time display
                timeDisplay.classList.remove('active');
            }
        }

        // Reset the stopwatch
        function resetStopwatch() {
            clearInterval(timerInterval);
            isRunning = false;
            elapsedTime = 0;
            lapCount = 0;
            
            // Reset display
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            millisecondsElement.textContent = "00";
            
            // Clear lap list
            lapList.innerHTML = "";
            
            // Update button states
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            resetBtn.disabled = true;
            lapBtn.disabled = true;
            
            // Add visual feedback
            startBtn.style.opacity = "1";
            pauseBtn.style.opacity = "0.6";
            resetBtn.style.opacity = "0.6";
            lapBtn.style.opacity = "0.6";
            
            // Remove active class from time display
            timeDisplay.classList.remove('active');
        }

        // Record a lap time
        function recordLap() {
            if (isRunning) {
                lapCount++;
                
                // Get current time values
                const milliseconds = Math.floor((elapsedTime % 1000) / 10);
                const seconds = Math.floor((elapsedTime / 1000) % 60);
                const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
                
                // Create lap element
                const lapItem = document.createElement('li');
                lapItem.className = 'lap-item';
                
                // Add lap number and time
                lapItem.innerHTML = `
                    <span class="lap-number">Lap ${lapCount}</span>
                    <span class="lap-time">${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}</span>
                `;
                
                // Add to the top of the list
                if (lapList.firstChild) {
                    lapList.insertBefore(lapItem, lapList.firstChild);
                } else {
                    lapList.appendChild(lapItem);
                }
                
                // Add visual feedback
                lapItem.style.animation = "fadeIn 0.5s ease";
                
                // Scroll to the top to show the latest lap
                lapList.parentElement.scrollTop = 0;
            }
        }

        // Event listeners
        startBtn.addEventListener('click', startStopwatch);
        pauseBtn.addEventListener('click', pauseStopwatch);
        resetBtn.addEventListener('click', resetStopwatch);
        lapBtn.addEventListener('click', recordLap);

        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                if (isRunning) {
                    pauseStopwatch();
                } else {
                    startStopwatch();
                }
            } else if (e.code === 'KeyL' && isRunning) {
                recordLap();
            } else if (e.code === 'KeyR') {
                resetStopwatch();
            }
        });

        // Add animation for new laps
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
   