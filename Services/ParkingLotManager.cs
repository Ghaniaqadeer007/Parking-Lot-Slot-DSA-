namespace ParkingLotSlotAllocator.Services;

using ParkingLotSlotAllocator.Models;

public record AllocationAction(ParkingSlot Slot, Vehicle Vehicle, ParkingTicket Ticket, DateTime Timestamp);

public class ParkingLotManager
{
    private static ParkingLotManager? _instance;
    public static ParkingLotManager Instance => _instance ??= new ParkingLotManager();

    public List<ParkingSlot> AllSlots { get; } = new();
    public List<Vehicle> EntranceQueue { get; } = new();

    public decimal TotalRevenue { get; private set; } = 0m;
    public int TotalVehiclesParkedToday { get; private set; } = 0;

    public event Action? OnLotUpdated;

    public ParkingLotManager()
    {
        InitializeParkingLot();
    }

    public void InitializeParkingLot()
    {
        AllSlots.Clear();
        EntranceQueue.Clear();

        int floors = 2;
        char[] sections = { 'A', 'B', 'C', 'D' };
        int slotsPerSection = 6;

        foreach (int floor in Enumerable.Range(1, floors))
        {
            foreach (char section in sections)
            {
                for (int num = 1; num <= slotsPerSection; num++)
                {
                    string id = $"{section}{floor}-{num:D2}";
                    SlotType type = num == 1 ? SlotType.Handicap
                        : (num == 2 && section == 'A') ? SlotType.VIP
                        : (num == 3 && (section == 'A' || section == 'B')) ? SlotType.ElectricVehicle
                        : num == 6 ? SlotType.Compact
                        : SlotType.Standard;

                    double totalDist = 8.0 + (section - 'A') * 12.0 + (floor - 1) * 35.0 + (num * 4.5);
                    decimal rate = type switch
                    {
                        SlotType.VIP => 25.00m,
                        SlotType.ElectricVehicle => 20.00m,
                        SlotType.Handicap => 10.00m,
                        SlotType.Compact => 12.00m,
                        _ => 15.00m
                    };

                    AllSlots.Add(new ParkingSlot(id, floor, section, num, type, totalDist, rate));
                }
            }
        }

        OnLotUpdated?.Invoke();
    }

    public (bool Success, ParkingSlot? Slot, ParkingTicket? Ticket, string Message) AllocateSlot(Vehicle vehicle, bool isSeeding = false)
    {
        return (false, null, null, "DSA allocation logic is currently disabled.");
    }

    public (bool Success, ParkingTicket? Ticket, string Message) ReleaseSlot(string query)
    {
        return (false, null, "DSA release logic is currently disabled.");
    }

    public (bool Success, string Message) UndoLastAllocation()
    {
        return (false, "DSA undo logic is currently disabled.");
    }

    public int TotalSlotsCount => AllSlots.Count;
    public int OccupiedSlotsCount => AllSlots.Count(s => !s.IsAvailable);
    public int AvailableSlotsCount => AllSlots.Count(s => s.IsAvailable);
    public double OccupancyPercentage => TotalSlotsCount > 0 ? (double)OccupiedSlotsCount / TotalSlotsCount * 100.0 : 0.0;
}
