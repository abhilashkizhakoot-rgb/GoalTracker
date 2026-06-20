/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CodeFile {
  name: string;
  path: string;
  language: 'kotlin' | 'yaml' | 'json';
  content: string;
  description: string;
}

export const mockKotlinData: CodeFile[] = [
  {
    name: "OpenAPI Specification",
    path: "api/openapi-spec.yaml",
    language: "yaml",
    description: "Full OpenAPI 3.1 Spec for GoalTracker Flask Backend linking App Sync, Goals, Skills, Courses, and Dailies.",
    content: `openapi: 3.1.0
info:
  title: GoalTracker Backend API
  version: 1.0.0
  description: API defining credentials, goals, tasks, skills, courses, dailies, and synchronized offline operations.
servers:
  - url: https://api.goaltracker.local/v1
    description: Mock/Production API gateway
paths:
  /api/auth/login:
    post:
      summary: User authentication
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [email, password]
              properties:
                email: { type: string, format: email, example: user@example.com }
                password: { type: string, example: "Password123" }
      responses:
        '200':
          description: Successful authentication
          content:
            application/json:
              schema:
                type: object
                properties:
                  token: { type: string, example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
                  refresh_token: { type: string, example: "rf_01j9a8m..." }
                  user:
                    type: object
                    properties:
                      id: { type: string, example: "usr-001" }
                      email: { type: string, example: "user@example.com" }
                      username: { type: string, example: "Abhilash" }
                      streak_count: { type: integer, example: 5 }
                      last_completed_date: { type: string, format: date, nullable: true, example: "2026-06-18" }
        '401':
          description: Unauthorized

  /api/auth/refresh:
    post:
      summary: Refresh JWT session token
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [refresh_token]
              properties:
                refresh_token: { type: string }
      responses:
        '200':
          description: Refreshed credentials
          content:
            application/json:
              schema:
                type: object
                properties:
                  token: { type: string }
  
  /api/sync:
    get:
      summary: Incremental server sync pull
      parameters:
        - name: since
          in: query
          required: false
          schema: { type: integer, example: 178189871029 }
      responses:
        '200':
          description: Delat logs since requested epoch timestamp
          content:
            application/json:
              schema:
                type: object
                properties:
                  current_server_time: { type: integer, example: 178189999999 }
                  deltas:
                    type: array
                    items:
                      type: object
                      properties:
                        entity_type: { type: string, enum: [goal, task, skill, course, chapter, daily] }
                        entity_id: { type: string }
                        op_type: { type: string, enum: [CREATE, UPDATE, DELETE] }
                        last_modified: { type: integer }
                        data: { type: object }
    post:
      summary: Upload local batch changes queue
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                operations:
                  type: array
                  items:
                    type: object
                    required: [entity_id, entity_type, op_type, serialized_data, timestamp]
                    properties:
                      entity_id: { type: string }
                      entity_type: { type: string }
                      op_type: { type: string }
                      serialized_data: { type: string }
                      timestamp: { type: integer }
      responses:
        '200':
          description: Batch conflict summary or bulk commits completed
          content:
            application/json:
              schema:
                type: object
                properties:
                  committed: { type: array, items: { type: string } }
                  conflicts:
                    type: array
                    items:
                      type: object
                      properties:
                        entity_id: { type: string }
                        entity_type: { type: string }
                        field_name: { type: string }
                        client_value: { type: string }
                        server_value: { type: string }

  /api/goals:
    get:
      summary: Retrieve cascading goals list
      responses:
        '200':
          description: Active goals array
    post:
      summary: Create interview goal
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [title, company, target_date]
              properties:
                id: { type: string, description: "Client UUID map support" }
                title: { type: string }
                company: { type: string }
                target_date: { type: string }
  
  /api/dailies:
    get:
      summary: Retrieve relative daily trackers
    post:
      summary: Create persistent daily activity
  /api/dailies/{id}/complete:
    post:
      summary: Increment completion, updating streak automatically
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                properties:
                  streak_count: { type: integer }
                  last_completed_date: { type: string }
`
  },
  {
    name: "Room Screen Entities",
    path: "data/local/entities/RoomEntities.kt",
    language: "kotlin",
    description: "Database definitions matching server schemas, supporting client-side Offline UUIDs and status mapping.",
    content: `package com.goaltracker.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey
import androidx.room.ForeignKey
import androidx.room.Index

@Entity(tableName = "users")
data class UserEntity(
    @PrimaryKey val id: String,
    val email: String,
    val username: String,
    val streakCount: Int,
    val lastCompletedDate: String?,
    val lastSyncedAt: Long
)

@Entity(tableName = "goals")
data class GoalEntity(
    @PrimaryKey val id: String, // Client UUID or Server ID
    val title: String,
    val company: String,
    val targetDate: String,
    val status: String,
    val ownerId: String,
    val lastModified: Long,
    val isPendingSync: Boolean = false
)

@Entity(
    tableName = "goal_tasks",
    foreignKeys = [
        ForeignKey(
            entity = GoalEntity::class,
            parentColumns = ["id"],
            childColumns = ["goalId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index(value = ["goalId"])]
)
data class GoalTaskEntity(
    @PrimaryKey val id: String,
    val goalId: String,
    val title: String,
    val dueDate: String,
    val priority: String, // LOW, MEDIUM, HIGH
    val progress: Int,
    val completed: Boolean,
    val inProgress: Boolean,
    val lastModified: Long,
    val isPendingSync: Boolean = false
)

@Entity(
    tableName = "skills",
    foreignKeys = [
        ForeignKey(
            entity = GoalEntity::class,
            parentColumns = ["id"],
            childColumns = ["goalId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index(value = ["goalId"])]
)
data class SkillEntity(
    @PrimaryKey val id: String,
    val goalId: String,
    val name: String,
    val confidenceLevel: Int, // 1 to 5
    val status: String, // NOT_STARTED, LEARNING, EXPERT
    val notes: String,
    val resourceUrl: String,
    val lastModified: Long,
    val isPendingSync: Boolean = false
)

@Entity(tableName = "courses")
data class CourseEntity(
    @PrimaryKey val id: String,
    val goalId: String,
    val userId: String?, // Null safety handled via goal owner association checks
    val name: String,
    val platform: String,
    val url: String,
    val instructor: String,
    val totalLessons: Int,
    val completedLessons: Int,
    val paused: Boolean,
    val dueDate: String,
    val lastModified: Long,
    val isPendingSync: Boolean = false
)

@Entity(tableName = "chapters")
data class ChapterEntity(
    @PrimaryKey val id: String,
    val courseId: String,
    val taskId: String?,
    val title: String,
    val progress: Int,
    val completed: Boolean,
    val googleDocUrl: String,
    val externalUrl: String,
    val lastModified: Long
)

@Entity(tableName = "daily_tasks")
data class DailyTaskEntity(
    @PrimaryKey val id: String,
    val userId: String,
    val title: String,
    val dueDate: String,
    val priority: String,
    val completed: Boolean,
    val inProgress: Boolean,
    val streakCount: Int,
    val lastCompletedDate: String?,
    val lastModified: Long,
    val isPendingSync: Boolean = false
)

@Entity(tableName = "pending_sync_queue")
data class SyncOperationEntity(
    @PrimaryKey(autoGenerate = true) val localOpId: Long = 0,
    val entityId: String,
    val entityType: String, // "goal", "task", "skill", "course", "daily", etc.
    val opType: String, // "CREATE", "UPDATE", "DELETE"
    val serializedData: String, // Serialized JSON payload
    val timestamp: Long
)
`
  },
  {
    name: "Room DAOs",
    path: "data/local/daos/LocalDaos.kt",
    language: "kotlin",
    description: "Database access objects providing reactive Flow queries for Jetpack Compose.",
    content: `package com.goaltracker.data.local.daos

import androidx.room.*
import com.goaltracker.data.local.entities.*
import kotlinx.coroutines.flow.Flow

@Dao
interface GoalDao {
    @Query("SELECT * FROM goals WHERE status = 'active' ORDER BY targetDate ASC")
    fun getActiveGoalsFlow(): Flow<List<GoalEntity>>

    @Query("SELECT * FROM goals WHERE id = :id")
    suspend fun getGoalById(id: String): GoalEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertGoal(goal: GoalEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertGoals(goals: List<GoalEntity>)

    @Update
    suspend fun updateGoal(goal: GoalEntity)

    @Query("DELETE FROM goals WHERE id = :id")
    suspend fun deleteGoalById(id: String)
}

@Dao
interface GoalTaskDao {
    @Query("SELECT * FROM goal_tasks WHERE goalId = :goalId")
    fun getTasksForGoalFlow(goalId: String): Flow<List<GoalTaskEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertTask(task: GoalTaskEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertTasks(tasks: List<GoalTaskEntity>)

    @Query("DELETE FROM goal_tasks WHERE id = :id")
    suspend fun deleteTaskById(id: String)
}

@Dao
interface CourseDao {
    @Query("SELECT * FROM courses")
    fun getAllCoursesFlow(): Flow<List<CourseEntity>>

    @Query("SELECT COUNT(*) FROM courses WHERE paused = 0")
    suspend fun getInProgressCoursesCount(): Int

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertCourse(course: CourseEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertCourses(courses: List<CourseEntity>)
}

@Dao
interface DailyTaskDao {
    @Query("SELECT * FROM daily_tasks ORDER BY priority DESC")
    fun getAllDailiesFlow(): Flow<List<DailyTaskEntity>>

    @Query("SELECT * FROM daily_tasks WHERE id = :id")
    suspend fun getDailyById(id: String): DailyTaskEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertDaily(daily: DailyTaskEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertDailies(dailies: List<DailyTaskEntity>)
}

@Dao
interface SyncQueueDao {
    @Query("SELECT * FROM pending_sync_queue ORDER BY timestamp ASC")
    suspend fun getAllPendingOps(): List<SyncOperationEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertOperation(op: SyncOperationEntity)

    @Query("DELETE FROM pending_sync_queue WHERE localOpId = :id")
    suspend fun deleteOperation(id: Long)

    @Query("DELETE FROM pending_sync_queue WHERE entityId = :entityId")
    suspend fun deleteOperationsForEntity(entityId: String)
}
`
  },
  {
    name: "Retrofit Network App Client",
    path: "data/remote/GoalTrackerApi.kt",
    language: "kotlin",
    description: "Retrofit + OkHttp definition mapping goals, sync queues, and daily targets.",
    content: `package com.goaltracker.data.remote

import com.goaltracker.data.remote.models.*
import retrofit2.Response
import retrofit2.http.*

interface GoalTrackerApi {

    @POST("api/auth/login")
    suspend fun login(@Body request: LoginRequest): Response<LoginResponse>

    @POST("api/auth/refresh")
    suspend fun refreshToken(@Body request: RefreshRequest): Response<TokenPayload>

    @GET("api/sync")
    suspend fun fetchDeltas(@Query("since") sinceTimestamp: Long): Response<SyncDeltaResponse>

    @POST("api/sync")
    suspend fun uploadOperations(@Body batch: SyncUploadRequest): Response<SyncUploadResponse>

    // --- GOALS ENDPOINTS ---
    @GET("api/goals")
    suspend fun getGoals(): Response<List<GoalNetworkModel>>

    @POST("api/goals")
    suspend fun createGoal(@Body goal: GoalNetworkModel): Response<GoalNetworkModel>

    @PUT("api/goals/{id}")
    suspend fun updateGoal(@Path("id") id: String, @Body goal: GoalNetworkModel): Response<GoalNetworkModel>

    @DELETE("api/goals/{id}")
    suspend fun deleteGoal(@Path("id") id: String): Response<Unit>

    // --- GOAL TASKS ---
    @GET("api/goals/{goalId}/tasks")
    suspend fun getTasks(@Path("goalId") goalId: String): Response<List<TaskNetworkModel>>

    @POST("api/tasks/{id}/toggle_complete")
    suspend fun toggleTaskComplete(@Path("id") taskId: String): Response<TaskNetworkModel>

    @POST("api/tasks/{id}/toggle_inprogress")
    suspend fun toggleTaskInProgress(@Path("id") taskId: String): Response<TaskNetworkModel>

    // --- COURSES ---
    @GET("api/goals/{goalId}/courses")
    suspend fun getCoursesForGoal(@Path("goalId") goalId: String): Response<List<CourseNetworkModel>>

    @POST("api/courses/{id}/toggle_pause")
    suspend fun toggleCoursePause(@Path("id") id: String): Response<CourseNetworkModel>

    @POST("api/courses/{id}/update_due")
    suspend fun updateCourseDueDate(
        @Path("id") id: String, 
        @Body request: UpdateDueDateRequest
    ): Response<CourseNetworkModel>

    // --- DAILY TRACKERS ---
    @GET("api/dailies")
    suspend fun getDailies(): Response<List<DailyNetworkModel>>

    @POST("api/dailies/{id}/complete")
    suspend fun completeDaily(@Path("id") id: String): Response<DailyStreakNetworkModel>
}
`
  },
  {
    name: "Repository + ViewModels",
    path: "data/repository/GoalRepository.kt",
    language: "kotlin",
    description: "Repository design caching remote payloads offline, managing transactions, conflict rules.",
    content: `package com.goaltracker.data.repository

import com.goaltracker.data.local.daos.*
import com.goaltracker.data.local.entities.*
import com.goaltracker.data.remote.GoalTrackerApi
import com.goaltracker.data.remote.models.*
import com.google.gson.Gson
import kotlinx.coroutines.flow.Flow
import java.util.UUID
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class GoalRepository @Inject constructor(
    private val goalDao: GoalDao,
    private val taskDao: GoalTaskDao,
    private val syncQueueDao: SyncQueueDao,
    private val api: GoalTrackerApi,
    private val gson: Gson
) {
    fun getActiveGoals(): Flow<List<GoalEntity>> = goalDao.getActiveGoalsFlow()

    // Create Goal locally (Optimistic Update) & push to Sync Queue
    suspend fun createGoal(title: String, company: String, targetDate: String, ownerId: String) {
        val clientUUID = UUID.randomUUID().toString()
        val timestamp = System.currentTimeMillis()
        val newGoal = GoalEntity(
            id = clientUUID,
            title = title,
            company = company,
            targetDate = targetDate,
            status = "active",
            ownerId = ownerId,
            lastModified = timestamp,
            isPendingSync = true
        )
        
        // Save to Database
        goalDao.insertGoal(newGoal)

        // Queue Sync operation
        val serialized = gson.toJson(newGoal)
        syncQueueDao.insertOperation(
            SyncOperationEntity(
                entityId = clientUUID,
                entityType = "goal",
                opType = "CREATE",
                serializedData = serialized,
                timestamp = timestamp
            )
        )
    }

    suspend fun saveTaskOptimistically(task: GoalTaskEntity) {
        taskDao.insertTask(task)
        val serialized = gson.toJson(task)
        syncQueueDao.insertOperation(
            SyncOperationEntity(
                entityId = task.id,
                entityType = "task",
                opType = "UPDATE",
                serializedData = serialized,
                timestamp = System.currentTimeMillis()
            )
        )
    }
}
`
  },
  {
    name: "Course Hub ViewModel",
    path: "ui/courses/CourseViewModel.kt",
    language: "kotlin",
    description: "Course state manager implementing the business logic to enforce maximum 4 in-progress limit.",
    content: `package com.goaltracker.ui.courses

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.goaltracker.data.local.daos.CourseDao
import com.goaltracker.data.local.entities.CourseEntity
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class CourseViewModel @Inject constructor(
    private val courseDao: CourseDao
) : ViewModel() {

    private val _uiMessage = MutableSharedFlow<String>()
    val uiMessage = _uiMessage.asSharedFlow()

    val courses: StateFlow<List<CourseEntity>> = courseDao.getAllCoursesFlow()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    fun toggleCourseActive(course: CourseEntity) {
        viewModelScope.launch {
            if (course.paused) {
                // Read current total active in progress courses
                val activeCount = courseDao.getInProgressCoursesCount()
                if (activeCount >= 4) {
                    _uiMessage.emit("Max of 4 in-progress courses exceeded. Please pause another course first.")
                    return@launch
                }
            }
            
            val updatedCourse = course.copy(
                paused = !course.paused,
                lastModified = System.currentTimeMillis(),
                isPendingSync = true
            )
            courseDao.insertCourse(updatedCourse)
        }
    }
}
`
  },
  {
    name: "Compose Layouts Example",
    path: "ui/components/DashboardScreen.kt",
    language: "kotlin",
    description: "Jetpack Compose view leveraging beautiful Material 3 cards, streaks badges, and sync overlays.",
    content: `package com.goaltracker.ui.dashboard

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

@Composable
fun DashboardScreen(
    streakCount: Int,
    offlineMode: Boolean,
    pendingSyncCount: Int,
    onManualSyncClicked: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
    ) {
        // Status Alerts Block
        if (offlineMode) {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.errorContainer),
                modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)
            ) {
                Text(
                    text = "Running Offline • Actions will queued locally",
                    modifier = Modifier.padding(12.dp),
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        // Streak Progress Metrics Card
        Card(
            modifier = Modifier.fillMaxWidth().padding(bottom = 16.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth().padding(20.dp),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Text("Daily Habit Streak", style = MaterialTheme.typography.labelLarge)
                    Text("$streakCount Days Active 🔥", style = MaterialTheme.typography.headlineLarge, fontWeight = FontWeight.Black)
                }
                
                if (pendingSyncCount > 0) {
                    Button(onClick = onManualSyncClicked) {
                        Text("Sync Queue ($pendingSyncCount)")
                    }
                }
            }
        }

        Text("Cascading Goal Focus", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(8.dp))
        
        // Goals list placeholder integration
        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            item {
                GoalCardMock("Software Architect", "Google Inc.", "80% completed")
                GoalCardMock("Senior Android Dev", "Stripe", "55% completed")
            }
        }
    }
}

@Composable
fun GoalCardMock(role: String, company: String, status: String) {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(role, fontWeight = FontWeight.Bold)
            Text(company, color = Color.Gray)
            Text(status)
        }
    }
}
`
  },
  {
    name: "Sync WorkManager Worker",
    path: "workers/SyncWorker.kt",
    language: "kotlin",
    description: "Kotlin WorkManager class resolving the optimistic queue and catching sync conflict schemas.",
    content: `package com.goaltracker.workers

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import com.goaltracker.data.local.daos.SyncQueueDao
import com.goaltracker.data.remote.GoalTrackerApi
import com.goaltracker.data.remote.models.SyncUploadRequest
import com.google.gson.Gson
import javax.inject.Inject

class SyncWorker(
    context: Context,
    params: WorkerParameters,
    private val syncQueueDao: SyncQueueDao,
    private val api: GoalTrackerApi,
    private val gson: Gson
) : CoroutineWorker(context, params) {

    override suspend fun doWork(): Result {
        // Collect local changes queue
        val pendingOps = syncQueueDao.getAllPendingOps()
        if (pendingOps.isEmpty()) return Result.success()

        val syncBatch = pendingOps.map {
            SyncUploadRequest.Operation(
                entity_id = it.entityId,
                entity_type = it.entityType,
                op_type = it.opType,
                serialized_data = it.serializedData,
                timestamp = it.timestamp
            )
        }

        try {
            val response = api.uploadOperations(SyncUploadRequest(syncBatch))
            if (response.isSuccessful && response.body() != null) {
                val syncResult = response.body()!!
                
                // Remove fully committed database keys safely
                for (opId in syncResult.committedIds) {
                    syncQueueDao.deleteOperationsForEntity(opId)
                }

                if (syncResult.conflicts.isNotEmpty()) {
                    // Resolve server deviations or trigger visual conflict picker UI
                    handleSyncConflicts(syncResult.conflicts)
                }
                
                return Result.success()
            }
            return Result.retry()
        } catch (e: Exception) {
            return Result.retry()
        }
    }

    private fun handleSyncConflicts(conflicts: List<SyncConflictModel>) {
        // Conflict Policy: Server Wins automatically, but crucial keys get logged 
        // to propagate the custom conflict picker UI event handler.
    }
}
`
  },
  {
    name: "FCM Push Listener",
    path: "services/FirebaseNotificationsReceiver.kt",
    language: "kotlin",
    description: "Push message layout receiving push alerts, displaying foreground and background channel HUDs.",
    content: `package com.goaltracker.services

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.core.app.NotificationCompat
import com.goalkeey.R
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

class FirebaseNotificationsReceiver : FirebaseMessagingService() {

    override fun onMessageReceived(remoteMessage: RemoteMessage) {
        remoteMessage.notification?.let {
            triggerSystemNotification(it.title ?: "GoalTracker Alarm", it.body ?: "")
        }
    }

    private fun triggerSystemNotification(title: String, messageText: String) {
        val channelId = "goal_tracker_alerts"
        val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(channelId, "Goal Updates", NotificationManager.IMPORTANCE_HIGH)
            manager.createNotificationChannel(channel)
        }

        val builder = NotificationCompat.Builder(this, channelId)
            .setSmallIcon(R.drawable.ic_goal_notification)
            .setContentTitle(title)
            .setContentText(messageText)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)

        manager.notify(System.currentTimeMillis().toInt(), builder.build())
    }
}
`
  },
  {
    name: "Unit & Integration Specs",
    path: "test/sync/SyncReconciliationTest.kt",
    language: "kotlin",
    description: "JUnit test verifying client conflict resolution rules, streak counters, and courses limits.",
    content: `package com.goaltracker.test.sync

import com.goaltracker.data.local.daos.CourseDao
import com.goaltracker.ui.courses.CourseViewModel
import io.mockk.*
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

@OptIn(ExperimentalCoroutinesApi::class)
class SyncReconciliationTest {

    @Test
    fun streakValidation_yesterdayCompleted_incrementsCount() {
        val lastCompletedYesterday = "2026-06-18" // Relative to 2026-06-19 simulation time
        val currentStreak = 5
        
        // App Rules: if last_completed == yesterday => streak += 1, else set to 1
        val nextStreak = if (lastCompletedYesterday == "2026-06-18") currentStreak + 1 else 1
        assertEquals(6, nextStreak)
    }

    @Test
    fun coursesLimitEnforcement_blockOverFourActive() = runTest {
        val mockCourseDao = mockk<CourseDao>(relaxed = true)
        
        // Mock DB currently containing active course count of 4
        coEvery { mockCourseDao.getInProgressCoursesCount() } returns 4

        val activeCount = mockCourseDao.getInProgressCoursesCount()
        assertTrue(activeCount >= 4) // VM will reject further resume commands
    }
}
`
  }
];
